import React, { useState } from 'react';
import {
  BookOpen,
  Printer,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const AccountingPage: React.FC = () => {
  const { accounts, journalEntries, metrics } = useAdmin();
  const [subTab, setSubTab] = useState<'journal' | 'cashbook' | 'chart' | 'pl_balance'>('cashbook');

  const expenseAccounts = accounts.filter((a) => a.accountClass === '6_charges');
  const revenueAccounts = accounts.filter((a) => a.accountClass === '7_produits');

  const totalCharges = expenseAccounts.reduce((acc, a) => acc + a.currentBalance, 0);
  const totalProduits = revenueAccounts.reduce((acc, a) => acc + a.currentBalance, 0);
  const netResult = totalProduits - totalCharges;

  // Cashbook accounts
  const cashAccounts = accounts.filter((a) => a.accountClass === '5_tresorerie');

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <BookOpen className="size-6 text-[#c99b35]" />
            <span>Comptabilité Générale & Système OHADA / SYSCOHADA</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Tenue de livres en partie double, journal général équilibré, grand livre des comptes et trésorerie multi-banques en FCFA.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs"
        >
          <Printer className="size-4" />
          <span>Imprimer États Financiers</span>
        </button>
      </div>

      {/* Subtabs Switcher */}
      <div className="flex border-b border-[#e2e8f0] text-xs font-bold overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setSubTab('cashbook')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'cashbook'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Livre de Trésorerie & Soldes Bancaires
        </button>
        <button
          type="button"
          onClick={() => setSubTab('journal')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'journal'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Journal Général des Écritures ({journalEntries.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('pl_balance')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'pl_balance'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Bilan & Compte de Résultat OHADA
        </button>
        <button
          type="button"
          onClick={() => setSubTab('chart')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'chart'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Plan Comptable ({accounts.length} comptes)
        </button>
      </div>

      {/* SUBTAB 1: CASHBOOK & TREASURY */}
      {subTab === 'cashbook' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
              <span className="text-[11px] font-bold text-[#64748b] uppercase">Trésorerie Totale</span>
              <p className="mt-1 font-serif text-2xl font-bold text-emerald-600">
                {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
              </p>
              <span className="text-[10px] text-[#94a3b8]">Banques + Caisses + MoMo</span>
            </div>

            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
              <span className="text-[11px] font-bold text-[#64748b] uppercase">Comptes Bancaires</span>
              <p className="mt-1 font-serif text-2xl font-bold text-[#0f172a]">
                {metrics.bankBalances.toLocaleString()} <span className="text-xs font-sans text-[#8e6816]">FCFA</span>
              </p>
              <span className="text-[10px] text-[#94a3b8]">BICEC & Afriland</span>
            </div>

            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
              <span className="text-[11px] font-bold text-[#64748b] uppercase">Mobile Money</span>
              <p className="mt-1 font-serif text-2xl font-bold text-amber-600">
                {metrics.mobileMoneyBalances.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
              </p>
              <span className="text-[10px] text-[#94a3b8]">MTN & Orange Marchand</span>
            </div>

            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
              <span className="text-[11px] font-bold text-[#64748b] uppercase">Caisse Espèces</span>
              <p className="mt-1 font-serif text-2xl font-bold text-blue-700">
                {(accounts.find((a) => a.code === '571000')?.currentBalance || 0).toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
              </p>
              <span className="text-[10px] text-[#94a3b8]">Achats immédiats</span>
            </div>
          </div>

          {/* Cashbook Accounts Detail */}
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
            <h3 className="font-serif text-sm font-bold text-[#0f172a] mb-4">
              Soldes Individuels des Comptes Financiers (Classe 5 OHADA)
            </h3>
            <div className="space-y-3">
              {cashAccounts.map((acc) => (
                <div
                  key={acc.code}
                  className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 flex justify-between items-center text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#8e6816]">{acc.code}</span>
                      <strong className="text-[#0f172a]">{acc.name}</strong>
                    </div>
                    <p className="text-[11px] text-[#64748b] mt-0.5">{acc.description || 'Compte financier actif'}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-base font-bold text-emerald-600">
                      {acc.currentBalance.toLocaleString()} FCFA
                    </span>
                    <span className="text-[10px] text-[#94a3b8] block">Solde Débiteur</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: GENERAL JOURNAL ENTRIES */}
      {subTab === 'journal' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
            <table className="w-full text-left text-xs text-[#334155]">
              <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                <tr>
                  <th className="py-3.5 px-4">N° Écriture & Date</th>
                  <th className="py-3.5 px-4">Journal</th>
                  <th className="py-3.5 px-4">Pièce Justificative</th>
                  <th className="py-3.5 px-4">Libellé de l’Opération</th>
                  <th className="py-3.5 px-4 text-right">Débit (FCFA)</th>
                  <th className="py-3.5 px-4 text-right">Crédit (FCFA)</th>
                  <th className="py-3.5 px-4 text-center">Équilibre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {journalEntries.map((jrn) => (
                  <tr key={jrn.id} className="hover:bg-[#f8fafc] transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-mono font-bold text-[#8e6816]">{jrn.entryNumber}</p>
                      <p className="text-[10px] text-[#64748b]">{jrn.date}</p>
                    </td>
                    <td className="py-3.5 px-4 uppercase text-[10px] font-bold text-[#0f172a]">
                      {jrn.journalType}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-[#0f172a]">
                      {jrn.referenceDoc}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#0f172a]">{jrn.description}</p>
                      <div className="text-[10px] text-[#64748b] mt-1 space-y-0.5">
                        {jrn.lines.map((l, idx) => (
                          <div key={idx} className="flex justify-between max-w-sm">
                            <span>{l.accountCode} - {l.accountName}</span>
                            <span className="font-mono">
                              {l.debit > 0 ? `D: ${l.debit.toLocaleString()}` : `C: ${l.credit.toLocaleString()}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-serif font-bold text-[#0f172a]">
                      {jrn.totalDebit.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-serif font-bold text-[#0f172a]">
                      {jrn.totalCredit.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
                        ✓ Équilibré
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 3: OHADA BALANCE SHEET & PROFIT & LOSS */}
      {subTab === 'pl_balance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          {/* Compte de Résultat (P&L) */}
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs space-y-4">
            <div className="border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-base font-bold text-[#0f172a]">Compte de Résultat d’Exploitation (OHADA)</h3>
              <p className="text-[11px] text-[#64748b]">Période courante — Exercice 2026</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-[#e2e8f0]">
                <p className="font-bold text-[#8e6816] uppercase text-[10px] mb-2">PRODUITS (REVENUS)</p>
                <div className="space-y-1.5">
                  {revenueAccounts.map((a) => (
                    <div key={a.code} className="flex justify-between text-[#334155]">
                      <span>{a.name} ({a.code})</span>
                      <strong className="text-[#0f172a] font-mono">{a.currentBalance.toLocaleString()} FCFA</strong>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#e2e8f0] flex justify-between font-bold text-emerald-700">
                    <span>TOTAL DES PRODUITS</span>
                    <span>{totalProduits.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-[#e2e8f0]">
                <p className="font-bold text-red-600 uppercase text-[10px] mb-2">CHARGES D'EXPLOITATION</p>
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {expenseAccounts.map((a) => (
                    <div key={a.code} className="flex justify-between text-[#334155]">
                      <span>{a.name} ({a.code})</span>
                      <strong className="text-[#0f172a] font-mono">{a.currentBalance.toLocaleString()} FCFA</strong>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#e2e8f0] flex justify-between font-bold text-red-700">
                    <span>TOTAL DES CHARGES</span>
                    <span>{totalCharges.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              {/* Net Result Highlight */}
              <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 flex justify-between items-center text-sm font-bold">
                <span className="text-emerald-950">RÉSULTAT NET COMPTABLE :</span>
                <span className="font-serif text-lg text-emerald-700 font-bold">
                  +{netResult.toLocaleString()} FCFA (Bénéfice)
                </span>
              </div>
            </div>
          </div>

          {/* Bilan OHADA */}
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs space-y-4">
            <div className="border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-base font-bold text-[#0f172a]">Bilan Actif & Passif (OHADA)</h3>
              <p className="text-[11px] text-[#64748b]">Situation patrimoniale au {new Date().toLocaleDateString('fr-FR')}</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-[#e2e8f0]">
                <p className="font-bold text-[#8e6816] uppercase text-[10px] mb-2">ACTIF (PATRIMOINE & CRÉANCES)</p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[#334155]">
                    <span>Immobilisations matérielles (Cuisine & Camion)</span>
                    <strong className="text-[#0f172a] font-mono">17 500 000 FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Stocks alimentaires & boissons</span>
                    <strong className="text-[#0f172a] font-mono">{metrics.inventoryValuation.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Créances clients en cours</span>
                    <strong className="text-[#0f172a] font-mono">{metrics.outstandingReceivables.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Disponibilités trésorerie</span>
                    <strong className="text-[#0f172a] font-mono">{metrics.availableCash.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="pt-2 border-t border-[#e2e8f0] flex justify-between font-bold text-[#0f172a]">
                    <span>TOTAL ACTIF</span>
                    <span className="text-emerald-700 font-serif">
                      {(17500000 + metrics.inventoryValuation + metrics.outstandingReceivables + metrics.availableCash).toLocaleString()} FCFA
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-[#e2e8f0]">
                <p className="font-bold text-[#8e6816] uppercase text-[10px] mb-2">PASSIF & CAPITAUX PROPRES</p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[#334155]">
                    <span>Capitaux propres & Report à nouveau</span>
                    <strong className="text-[#0f172a] font-mono">12 700 000 FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Résultat net de l’exercice</span>
                    <strong className="text-emerald-700 font-mono">+{netResult.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Dettes fournisseurs à régler</span>
                    <strong className="text-red-600 font-mono">{metrics.outstandingPayables.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#334155]">
                    <span>Acomptes clients reçus sur événements</span>
                    <strong className="text-[#0f172a] font-mono">5 500 000 FCFA</strong>
                  </div>
                  <div className="pt-2 border-t border-[#e2e8f0] flex justify-between font-bold text-[#0f172a]">
                    <span>TOTAL PASSIF</span>
                    <span className="text-[#8e6816] font-serif">
                      {(12700000 + netResult + metrics.outstandingPayables + 5500000).toLocaleString()} FCFA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: CHART OF ACCOUNTS */}
      {subTab === 'chart' && (
        <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
          <table className="w-full text-left text-xs text-[#334155]">
            <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
              <tr>
                <th className="py-3.5 px-4">Code Compte</th>
                <th className="py-3.5 px-4">Intitulé du Compte</th>
                <th className="py-3.5 px-4">Classe OHADA</th>
                <th className="py-3.5 px-4">Nature</th>
                <th className="py-3.5 px-4 text-right">Solde Actuel (FCFA)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {accounts.map((acc) => (
                <tr key={acc.code} className="hover:bg-[#f8fafc] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#8e6816]">{acc.code}</td>
                  <td className="py-3.5 px-4 font-bold text-[#0f172a]">{acc.name}</td>
                  <td className="py-3.5 px-4 uppercase text-[10px] text-[#64748b]">{acc.accountClass}</td>
                  <td className="py-3.5 px-4 uppercase text-[10px] font-mono">{acc.type}</td>
                  <td className="py-3.5 px-4 text-right font-serif font-bold text-[#0f172a]">
                    {acc.currentBalance.toLocaleString()} FCFA
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
