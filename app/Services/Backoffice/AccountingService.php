<?php

namespace App\Services\Backoffice;

use App\Models\Account;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\JournalEntry;
use App\Models\JournalLine;
use App\Models\AuditLog;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Double-entry accounting engine (section 14.B).
 *
 * Rules enforced here:
 *  - every entry MUST balance (total debits == total credits)
 *  - every entry has a unique reference
 *  - entries are written inside a DB transaction
 *  - posted entries are never mutated; corrections use reversal entries
 *  - every posting records the responsible user in the audit trail
 */
final class AccountingService
{
    /**
     * Post a balanced journal entry.
     *
     * @param  array<int, array{account: int|string, debit?: int, credit?: int, memo?: string}>  $lines
     * @param  array{date?:string, description?:string, source_type?:string, source_id?:int|string, user_id?:int}  $meta
     */
    public function post(array $lines, array $meta = []): JournalEntry
    {
        $normalised = [];
        $totalDebit = 0;
        $totalCredit = 0;

        foreach ($lines as $line) {
            $account = $line['account'] instanceof Account
                ? $line['account']
                : Account::where('code', (string) $line['account'])->firstOrFail();

            $debit  = max(0, (int) ($line['debit'] ?? 0));
            $credit = max(0, (int) ($line['credit'] ?? 0));

            if ($debit === 0 && $credit === 0) {
                continue;
            }

            $normalised[] = [
                'account_id' => $account->id,
                'debit'      => $debit,
                'credit'     => $credit,
                'memo'       => $line['memo'] ?? null,
            ];

            $totalDebit  += $debit;
            $totalCredit += $credit;
        }

        if ($totalDebit !== $totalCredit) {
            throw new \RuntimeException(
                "Unbalanced journal entry: debits {$totalDebit} != credits {$totalCredit}."
            );
        }

        if ($totalDebit === 0) {
            throw new \RuntimeException('Journal entry has no amounts.');
        }

        return DB::transaction(function () use ($normalised, $totalDebit, $meta) {
            $entry = JournalEntry::create([
                'reference'         => $meta['reference'] ?? $this->nextReference(),
                'entry_date'        => $meta['date'] ?? now()->toDateString(),
                'description'       => $meta['description'] ?? null,
                'source_type'       => $meta['source_type'] ?? 'manual',
                'source_id'         => $meta['source_id'] ?? null,
                'fiscal_period_id'  => $this->periodIdFor($meta['date'] ?? now()->toDateString()),
                'is_posted'         => true,
                'is_reversal'       => false,
                'created_by'        => $meta['user_id'] ?? null,
            ]);

            foreach ($normalised as $line) {
                JournalLine::create($line + ['entry_id' => $entry->id]);
            }

            $this->audit($meta['user_id'] ?? null, 'posted', 'journal_entries', $entry->id, null, [
                'reference' => $entry->reference,
                'total'     => $totalDebit,
            ]);

            return $entry;
        });
    }

    /**
     * Reverse a posted entry (never delete it — section 14.J).
     */
    public function reverse(JournalEntry $entry, int $userId, ?string $reason = null): JournalEntry
    {
        return DB::transaction(function () use ($entry, $userId, $reason) {
            $lines = $entry->lines()->get(['account_id', 'debit', 'credit', 'memo']);

            $reversal = JournalEntry::create([
                'reference'         => $this->nextReference('JE-R'),
                'entry_date'        => now()->toDateString(),
                'description'       => 'Reversal of '.$entry->reference.($reason ? ' — '.$reason : ''),
                'source_type'       => 'reversal',
                'source_id'         => $entry->id,
                'is_posted'         => true,
                'is_reversal'       => true,
                'reverses_entry_id' => $entry->id,
                'created_by'        => $userId,
            ]);

            foreach ($lines as $line) {
                JournalLine::create([
                    'entry_id'   => $reversal->id,
                    'account_id' => $line->account_id,
                    'debit'      => $line->credit,   // swapped
                    'credit'     => $line->debit,
                    'memo'       => $line->memo,
                ]);
            }

            $this->audit($userId, 'reversed', 'journal_entries', $entry->id,
                ['reference' => $entry->reference], ['reference' => $reversal->reference]);

            return $reversal;
        });
    }

    /** Record money moving through a cash / bank / Mobile Money account. */
    public function cash(
        string $bankAccountName,
        string $direction,
        int $amount,
        string $date,
        string $description,
        ?string $sourceType = null,
        ?int $sourceId = null,
        ?int $userId = null,
    ): BankTransaction {
        return DB::transaction(function () use ($bankAccountName, $direction, $amount, $date, $description, $sourceType, $sourceId, $userId) {
            $account = BankAccount::where('name', $bankAccountName)->firstOrFail();

            $transaction = BankTransaction::create([
                'bank_account_id' => $account->id,
                'reference'       => $this->nextReference($direction === 'in' ? 'BTI' : 'BTO'),
                'transacted_on'   => $date,
                'direction'       => $direction,
                'amount'          => $amount,
                'description'     => $description,
                'source_type'     => $sourceType,
                'source_id'       => $sourceId,
                'created_by'      => $userId,
            ]);

            $this->audit($userId, 'created', 'bank_transactions', $transaction->id, null, [
                'direction' => $direction,
                'amount'    => $amount,
            ]);

            return $transaction;
        });
    }

    public function balanceFor(string $bankAccountName): int
    {
        $account = BankAccount::where('name', $bankAccountName)->first();

        if (! $account) {
            return 0;
        }

        $in  = $account->transactions()->where('direction', 'in')->sum('amount');
        $out = $account->transactions()->where('direction', 'out')->sum('amount');

        return (int) ($account->opening_balance + $in - $out);
    }

    /** Balance of a single account as of a date (debits - credits). */
    public function accountBalance(int $accountId, ?string $asOf = null): int
    {
        return (int) JournalLine::query()
            ->where('account_id', $accountId)
            ->whereHas('entry', function ($q) use ($asOf) {
                $q->where('is_posted', true);
                if ($asOf) {
                    $q->whereDate('entry_date', '<=', $asOf);
                }
            })
            ->selectRaw('COALESCE(SUM(debit),0) - COALESCE(SUM(credit),0) AS bal')
            ->value('bal');
    }

    public function nextReference(string $prefix = 'JE'): string
    {
        do {
            $ref = $prefix.'-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (JournalEntry::where('reference', $ref)->exists());

        return $ref;
    }

    public function nextExpenseReference(): string
    {
        do {
            $ref = 'EX-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (DB::table('expenses')->where('reference', $ref)->exists());

        return $ref;
    }

    public function nextPurchaseOrderReference(): string
    {
        do {
            $ref = 'PO-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (DB::table('purchase_orders')->where('reference', $ref)->exists());

        return $ref;
    }

    public function nextPurchaseRequestReference(): string
    {
        do {
            $ref = 'PR-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (DB::table('purchase_requests')->where('reference', $ref)->exists());

        return $ref;
    }

    public function nextSupplierPaymentReference(): string
    {
        do {
            $ref = 'SP-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (DB::table('supplier_payments')->where('reference', $ref)->exists());

        return $ref;
    }

    private function periodIdFor(string $date): ?int
    {
        $period = DB::table('fiscal_periods')
            ->whereDate('starts_on', '<=', $date)
            ->whereDate('ends_on', '>=', $date)
            ->first();

        return $period?->id;
    }

    public function audit(?int $userId, string $action, string $entity, ?int $entityId, ?array $before, ?array $after): void
    {
        try {
            AuditLog::create([
                'user_id'   => $userId,
                'action'    => $action,
                'entity'    => $entity,
                'entity_id' => $entityId,
                'before'    => $before,
                'after'     => $after,
                'ip_address'=> request()?->ip(),
                'user_agent'=> request()?->userAgent(),
                'created_at'=> now(),
            ]);
        } catch (\Throwable) {
            // Never block a financial operation because auditing failed.
        }
    }
}
