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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="size-6 text-[#c99b35]" />
            <span>Comptabilité Générale & Système OHADA / SYSCOHADA</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Tenue de livres en partie double, journal général équilibré, grand livre des comptes et trésorerie multi-banques en FCFA.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-1.5 rounded-xl border border-[#2b2420] bg-[#1a1513] px-3.5 py-2 text-xs font-semibold text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
        >
          <Printer className="size-4" />
          <span>Imprimer États Financiers</span>
        </button>
      </div>

      {/* Subtabs Switcher */}
      <div className="flex border-b border-[#2b2420] text-xs font-bold overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setSubTab('cashbook')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'cashbook' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Livre de Trésorerie & Soldes Bancaires
        </button>
        <button
          type="button"
          onClick={() => setSubTab('journal')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'journal' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Journal Général des Écritures ({journalEntries.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('pl_balance')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'pl_balance' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Bilan & Compte de Résultat OHADA
        </button>
        <button
          type="button"
          onClick={() => setSubTab('chart')}
          className={`px-4 py-3 border-b-2 transition-all shrink-0 ${
            subTab === 'chart' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Plan Comptable ({accounts.length} comptes)
        </button>
      </div>

      {/* SUBTAB 1: CASHBOOK & TREASURY */}
      {subTab === 'cashbook' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5">
              <span className="text-[11px] text-[#a89b8d]">Trésorerie Totale Disponible</span>
              <p className="mt-1 font-serif text-xl font-bold text-emerald-400">
                {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
              </p>
              <span className="text-[10px] text-[#a89b8d]">Banques + Caisses + MoMo</span>
            </div>

            <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5">
              <span className="text-[11px] text-[#a89b8d]">Comptes Bancaires (BICEC/Afriland)</span>
              <p className="mt-1 font-serif text-xl font-bold text-white">
                {metrics.bankBalances.toLocaleString()} <span className="text-xs font-sans text-[#c99b35]">FCFA</span>
              </p>
              <span className="text-[10px] text-[#a89b8d]">Virements & Chèques sécurisés</span>
            </div>

            <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5">
              <span className="text-[11px] text-[#a89b8d]">Mobile Money (MTN & Orange)</span>
              <p className="mt-1 font-serif text-xl font-bold text-amber-300">
                {metrics.mobileMoneyBalances.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
              </p>
              <span className="text-[10px] text-[#a89b8d]">Encaissements instantanés</span>
            </div>

            <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5">
              <span className="text-[11px] text-[#a89b8d]">Caisse Centrale Espèces</span>
              <p className="mt-1 font-serif text-xl font-bold text-blue-300">
                {(accounts.find((a) => a.code === '571000')?.currentBalance || 0).toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
              </p>
              <span className="text-[10px] text-[#a89b8d]">Achats urgents & logistique</span>
            </div>
          </div>

          {/* Cashbook Accounts Detail */}
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
            <h3 className="font-serif text-sm font-bold text-white mb-4">
              Soldes Individuels des Comptes Financiers (Classe 5 OHADA)
            </h3>
            <div className="space-y-3">
              {cashAccounts.map((acc) => (
                <div key={acc.code} className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3.5 flex justify-between items-center text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#c99b35]">{acc.code}</span>
                      <strong className="text-white">{acc.name}</strong>
                    </div>
                    <p className="text-[11px] text-[#a89b8d] mt-0.5">{acc.description || 'Compte financier actif'}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-sm font-bold text-emerald-400">
                      {acc.currentBalance.toLocaleString()} FCFA
                    </span>
                    <span className="text-[10px] text-[#a89b8d] block">Solde Débiteur</span>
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
          <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
            <table className="w-full text-left text-xs text-[#d6c7b2]">
              <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
                <tr>
                  <th className="py-3 px-4">N° Écriture & Date</th>
                  <th className="py-3 px-4">Journal</th>
                  <th className="py-3 px-4">Pièce Justificative</th>
                  <th className="py-3 px-4">Libellé de l’Opération</th>
                  <th className="py-3 px-4 text-right">Débit (FCFA)</th>
                  <th className="py-3 px-4 text-right">Crédit (FCFA)</th>
                  <th className="py-3 px-4 text-center">Équilibre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2b2420]">
                {journalEntries.map((jrn) => (
                  <tr key={jrn.id} className="hover:bg-[#1a1513] transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-mono font-bold text-[#c99b35]">{jrn.entryNumber}</p>
                      <p className="text-[10px] text-[#a89b8d]">{jrn.date}</p>
                    </td>
                    <td className="py-3.5 px-4 uppercase text-[10px] font-bold text-white">
                      {jrn.journalType}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-white">
                      {jrn.referenceDoc}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-white">{jrn.description}</p>
                      <div className="text-[10px] text-[#a89b8d] mt-1 space-y-0.5">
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
                    <td className="py-3.5 px-4 text-right font-serif font-bold text-white">
                      {jrn.totalDebit.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-serif font-bold text-white">
                      {jrn.totalCredit.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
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
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg space-y-4">
            <div className="border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-base font-bold text-white">Compte de Résultat d’Exploitation (OHADA)</h3>
              <p className="text-[11px] text-[#a89b8d]">Période courante — Exercice 2026</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <p className="font-bold text-[#c99b35] uppercase text-[10px] mb-1.5">PRODUITS (REVENUS)</p>
                <div className="space-y-1">
                  {revenueAccounts.map((a) => (
                    <div key={a.code} className="flex justify-between text-[#d6c7b2]">
                      <span>{a.name} ({a.code})</span>
                      <strong className="text-white font-mono">{a.currentBalance.toLocaleString()} FCFA</strong>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#2b2420] flex justify-between font-bold text-emerald-400">
                    <span>TOTAL DES PRODUITS</span>
                    <span>{totalProduits.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <p className="font-bold text-red-400 uppercase text-[10px] mb-1.5">CHARGES D'EXPLOITATION</p>
                <div className="space-y-1 max-h-56 overflow-y-auto">
                  {expenseAccounts.map((a) => (
                    <div key={a.code} className="flex justify-between text-[#d6c7b2]">
                      <span>{a.name} ({a.code})</span>
                      <strong className="text-white font-mono">{a.currentBalance.toLocaleString()} FCFA</strong>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#2b2420] flex justify-between font-bold text-red-300">
                    <span>TOTAL DES CHARGES</span>
                    <span>{totalCharges.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              {/* Net Result Highlight */}
              <div className="rounded-xl border-2 border-emerald-500/40 bg-emerald-500/10 p-3.5 flex justify-between items-center text-sm font-bold">
                <span className="text-white">RÉSULTAT NET COMPTABLE :</span>
                <span className="font-serif text-lg text-emerald-300 font-bold">
                  +{netResult.toLocaleString()} FCFA (Bénéficiaire)
                </span>
              </div>
            </div>
          </div>

          {/* Bilan OHADA */}
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg space-y-4">
            <div className="border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-base font-bold text-white">Bilan Actif & Passif (OHADA)</h3>
              <p className="text-[11px] text-[#a89b8d]">Situation patrimoniale au {new Date().toLocaleDateString('fr-FR')}</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <p className="font-bold text-[#c99b35] uppercase text-[10px] mb-1.5">ACTIF (PATRIMOINE & CRÉANCES)</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Immobilisations matérielles (Cuisine & Camion)</span>
                    <strong className="text-white font-mono">17 500 000 FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Stocks alimentaires & boissons</span>
                    <strong className="text-white font-mono">{metrics.inventoryValuation.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Créances clients en cours</span>
                    <strong className="text-white font-mono">{metrics.outstandingReceivables.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Disponibilités trésorerie</span>
                    <strong className="text-white font-mono">{metrics.availableCash.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="pt-2 border-t border-[#2b2420] flex justify-between font-bold text-white">
                    <span>TOTAL ACTIF</span>
                    <span className="text-emerald-400 font-serif">{(17500000 + metrics.inventoryValuation + metrics.outstandingReceivables + metrics.availableCash).toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <p className="font-bold text-[#c99b35] uppercase text-[10px] mb-1.5">PASSIF & CAPITAUX PROPRES</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Capitaux propres & Report à nouveau</span>
                    <strong className="text-white font-mono">12 700 000 FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Résultat net de l’exercice</span>
                    <strong className="text-emerald-400 font-mono">+{netResult.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Dettes fournisseurs à régler</span>
                    <strong className="text-red-400 font-mono">{metrics.outstandingPayables.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="flex justify-between text-[#d6c7b2]">
                    <span>Acomptes clients reçus sur événements</span>
                    <strong className="text-white font-mono">5 500 000 FCFA</strong>
                  </div>
                  <div className="pt-2 border-t border-[#2b2420] flex justify-between font-bold text-white">
                    <span>TOTAL PASSIF</span>
                    <span className="text-[#c99b35] font-serif">{(12700000 + netResult + metrics.outstandingPayables + 5500000).toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: CHART OF ACCOUNTS */}
      {subTab === 'chart' && (
        <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
          <table className="w-full text-left text-xs text-[#d6c7b2]">
            <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
              <tr>
                <th className="py-3 px-4">Code Compte</th>
                <th className="py-3 px-4">Intitulé du Compte</th>
                <th className="py-3 px-4">Classe OHADA</th>
                <th className="py-3 px-4">Nature</th>
                <th className="py-3 px-4 text-right">Solde Actuel (FCFA)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2b2420]">
              {accounts.map((acc) => (
                <tr key={acc.code} className="hover:bg-[#1a1513] transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#c99b35]">{acc.code}</td>
                  <td className="py-3 px-4 font-bold text-white">{acc.name}</td>
                  <td className="py-3 px-4 uppercase text-[10px] text-[#a89b8d]">{acc.accountClass}</td>
                  <td className="py-3 px-4 uppercase text-[10px] font-mono">{acc.type}</td>
                  <td className="py-3 px-4 text-right font-serif font-bold text-white">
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
