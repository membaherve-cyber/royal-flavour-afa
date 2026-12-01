<?php

namespace Database\Seeders;

use App\Models\Account;
use App\Models\BankAccount;
use App\Models\ExpenseCategory;
use App\Models\FiscalPeriod;
use App\Models\InventoryCategory;
use Illuminate\Database\Seeder;

/**
 * Seeds the accounting chart of accounts, expense categories, inventory
 * categories and fiscal periods. These are the STARTING CONFIGURATION the
 * business needs before it can record anything — not dummy transaction data.
 */
final class BackofficeSeeder extends Seeder
{
    public function run(): void
    {
        $this->accounts();
        $this->bankAccounts();
        $this->expenseCategories();
        $this->inventoryCategories();
        $this->fiscalPeriods();
    }

    private function accounts(): void
    {
        $accounts = [
            // Assets — class 5 & 2 (SYSCOHADA-aligned)
            ['1011', 'Caisse principale',                        'asset',   'cash'],
            ['1021', 'Compte bancaire',                          'asset',   'bank'],
            ['1051', 'MTN Mobile Money',                         'asset',   'momo_mtn'],
            ['1052', 'Orange Money',                             'asset',   'momo_orange'],
            ['1055', 'Intrants stockés — Denrées alimentaires',  'asset',   'inventory'],
            ['1056', 'Intrants stockés — Boissons',              'asset',   'inventory'],
            ['1057', 'Intrants stockés — Consommables',          'asset',   'inventory'],
            ['1031', 'Clients',                                  'asset',   'ar'],
            ['1041', 'Avances aux fournisseurs',                 'asset',   'prepaid'],
            ['2011', 'Matériel de cuisine',                      'asset',   'equipment'],
            ['2012', 'Mobilier et équipement de salle',          'asset',   'equipment'],
            ['2013', 'Véhicules',                                'asset',   'equipment'],

            // Liabilities — class 4
            ['4011', 'Fournisseurs',                             'liability','ap'],
            ['4012', 'Fournisseurs — Dettes courantes',          'liability','ap'],
            ['1611', 'Emprunts bancaires',                       'liability','loan'],
            ['4441', 'TVA collectée',                            'liability','tax'],
            ['4442', 'TVA déductible',                           'liability','tax'],
            ['4211', 'Personnel — Rémunérations dues',           'liability','payroll'],

            // Equity — class 1
            ['1013', 'Capital social',                           'equity',  'capital'],
            ['1101', 'Report à nouveau',                         'equity',  'retained'],
            ['1201', 'Résultat de l\'exercice',                  'equity',  'result'],

            // Revenue — class 7
            ['7011', 'Ventes de repas traiteur',                 'revenue', 'catering'],
            ['7012', 'Ventes de plats (à emporter)',             'revenue', 'food_sales'],
            ['7021', 'Ventes de boissons',                       'revenue', 'beverage_sales'],
            ['7061', 'Location de matériel',                     'revenue', 'equipment_rental'],
            ['7081', 'Autres produits d\'activités',             'revenue', 'other_income'],

            // Expenses — class 6
            ['6011', 'Achats de denrées alimentaires',           'expense', 'direct_food'],
            ['6012', 'Achats de boissons',                       'expense', 'direct_beverage'],
            ['6021', 'Achats non stockés — Consommables',        'expense', 'direct_consumable'],
            ['6041', 'Location de matériel',                     'expense', 'direct_equipment'],
            ['6051', 'Transport et carburant',                   'expense', 'direct_transport'],
            ['6061', 'Décoration et fleurs',                     'expense', 'direct_decoration'],
            ['6071', 'Location de salle',                        'expense', 'direct_venue'],
            ['6081', 'Main d\'œuvre événementielle',             'expense', 'direct_labour'],
            ['6091', 'Autres charges directes',                  'expense', 'other_direct'],
            ['6111', 'Salaires personnel permanent',             'expense', 'payroll'],
            ['6121', 'Charges sociales',                         'expense', 'payroll'],
            ['6151', 'Électricité et eau',                       'expense', 'utilities'],
            ['6161', 'Internet et télécommunications',           'expense', 'utilities'],
            ['6171', 'Marketing et publicité',                   'expense', 'marketing'],
            ['6181', 'Entretien et réparations',                 'expense', 'maintenance'],
            ['6191', 'Frais administratifs',                     'expense', 'administrative'],
        ];

        foreach ($accounts as [$code, $name, $type, $subtype]) {
            Account::updateOrCreate(
                ['code' => $code],
                ['name' => $name, 'type' => $type, 'subtype' => $subtype, 'is_system' => true]
            );
        }
    }

    private function bankAccounts(): void
    {
        foreach ([
            ['Caisse principale', 'cash', 0],
            ['Compte bancaire',   'bank', 0],
            ['MTN Mobile Money',  'momo_mtn', 0],
            ['Orange Money',      'momo_orange', 0],
        ] as [$name, $type, $opening]) {
            BankAccount::firstOrCreate(
                ['name' => $name],
                ['type' => $type, 'opening_balance' => $opening]
            );
        }
    }

    private function expenseCategories(): void
    {
        $foodAcct = Account::where('code', '6011')->first()?->id;
        $bevAcct  = Account::where('code', '6012')->first()?->id;
        $labourAcct = Account::where('code', '6081')->first()?->id;
        $transportAcct = Account::where('code', '6051')->first()?->id;
        $equipAcct = Account::where('code', '6041')->first()?->id;
        $decoAcct = Account::where('code', '6061')->first()?->id;
        $venueAcct = Account::where('code', '6071')->first()?->id;
        $utilAcct = Account::where('code', '6151')->first()?->id;
        $mktAcct = Account::where('code', '6171')->first()?->id;
        $admAcct = Account::where('code', '6191')->first()?->id;
        $maintAcct = Account::where('code', '6181')->first()?->id;

        $cats = [
            ['Nourriture',              'FOOD',    true,  $foodAcct],
            ['Boissons',                'BEV',     true,  $bevAcct],
            ['Main d\'œuvre',           'LAB',     true,  $labourAcct],
            ['Transport',               'TRANS',   true,  $transportAcct],
            ['Carburant',               'FUEL',    true,  $transportAcct],
            ['Équipement',              'EQUIP',   true,  $equipAcct],
            ['Location de matériel',    'RENT',    true,  $equipAcct],
            ['Location de salle',       'VENUE',   true,  $venueAcct],
            ['Décoration',              'DECO',    true,  $decoAcct],
            ['Électricité',             'ELEC',    false, $utilAcct],
            ['Eau',                     'WATER',   false, $utilAcct],
            ['Internet',                'NET',     false, $utilAcct],
            ['Marketing',               'MKTG',    false, $mktAcct],
            ['Administration',          'ADMIN',   false, $admAcct],
            ['Entretien',               'MAINT',   false, $maintAcct],
            ['Bien-être du personnel',  'WELFARE', false, $labourAcct],
            ['Autres dépenses',         'OTHER',   false, null],
        ];

        foreach ($cats as [$name, $code, $isDirect, $accountId]) {
            ExpenseCategory::updateOrCreate(
                ['name' => $name],
                ['code' => $code, 'is_direct' => $isDirect, 'account_id' => $accountId]
            );
        }
    }

    private function inventoryCategories(): void
    {
        foreach ([
            'Viandes et volailles',
            'Poissons et fruits de mer',
            'Légumes',
            'Fruits',
            'Ingrédients secs',
            'Boissons',
            'Épices',
            'Emballages',
            'Consommables de cuisine',
            'Produits d\'entretien',
            'Autres fournitures',
        ] as $name) {
            InventoryCategory::firstOrCreate(['name' => $name]);
        }
    }

    private function fiscalPeriods(): void
    {
        $start = now()->subMonths(11)->startOfMonth();
        for ($i = 0; $i < 12; $i++) {
            $period = $start->copy()->addMonths($i);
            FiscalPeriod::firstOrCreate(
                ['name' => $period->format('Y-m')],
                [
                    'starts_on' => $period->copy()->startOfMonth(),
                    'ends_on'   => $period->copy()->endOfMonth(),
                    'is_closed' => false,
                ]
            );
        }
    }
}
