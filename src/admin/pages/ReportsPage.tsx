import React, { useState } from 'react';
import {
  BarChart3,
  Download,
  Printer,
  TrendingUp,
  Award,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const ReportsPage: React.FC = () => {
  const { metrics, projects, recipes } = useAdmin();
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');

  // Profitability rankings
  const rankedProjects = [...projects].sort((a, b) => {
    const profitA = a.contractAmount - Object.values(a.actualCosts).reduce((x, y) => x + y, 0);
    const profitB = b.contractAmount - Object.values(b.actualCosts).reduce((x, y) => x + y, 0);
    return profitB - profitA;
  });

  const handleExportFullReport = () => {
    const content =
      `RAPPORT D'ACTIVITÉ & GESTION — ROYAL FLAVOR BY AFA\n` +
      `Date : ${new Date().toLocaleDateString('fr-FR')}\n\n` +
      `1. SYNTHÈSE FINANCIÈRE\n` +
      `Chiffre d'Affaires Facturé : ${metrics.totalRevenue.toLocaleString()} FCFA\n` +
      `Trésorerie Encaissée : ${metrics.totalCashReceived.toLocaleString()} FCFA\n` +
      `Dépenses d'Exploitation : ${metrics.totalExpenses.toLocaleString()} FCFA\n` +
      `Bénéfice Net d'Exploitation : ${metrics.operatingProfit.toLocaleString()} FCFA (Marge : ${metrics.profitMarginPct}%)\n` +
      `Trésorerie Disponible : ${metrics.availableCash.toLocaleString()} FCFA\n` +
      `Créances Clients : ${metrics.outstandingReceivables.toLocaleString()} FCFA\n` +
      `Dettes Fournisseurs : ${metrics.outstandingPayables.toLocaleString()} FCFA\n\n` +
      `2. PROJETS & ÉVÉNEMENTS PHARES\n` +
      rankedProjects
        .map(
          (p) =>
            `- ${p.reference} : ${p.name} | Contrat : ${p.contractAmount.toLocaleString()} FCFA | Invités : ${p.guestCount}`
        )
        .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rapport_gestion_royal_flavors_${new Date().toISOString().substring(0, 10)}.txt`;
    link.click();
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <BarChart3 className="size-6 text-[#c99b35]" />
            <span>Centre de Décision & Business Intelligence (BI)</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Analyses de performance décisionnelles pour la cheffe d'entreprise, rentabilité par prestation et exportations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs"
          >
            <Printer className="size-4" />
            <span>Imprimer</span>
          </button>
          <button
            type="button"
            onClick={handleExportFullReport}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-110"
          >
            <Download className="size-4" />
            <span>Télécharger Rapport</span>
          </button>
        </div>
      </div>

      {/* Period Selection */}
      <div className="flex gap-2 text-xs font-bold bg-white border border-[#e2e8f0] p-1.5 rounded-2xl w-fit shadow-xs">
        <button
          type="button"
          onClick={() => setSelectedPeriod('month')}
          className={`px-3.5 py-1.5 rounded-xl transition-all ${
            selectedPeriod === 'month' ? 'bg-[#c99b35] text-white shadow-2xs' : 'text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Ce Mois (Novembre 2026)
        </button>
        <button
          type="button"
          onClick={() => setSelectedPeriod('quarter')}
          className={`px-3.5 py-1.5 rounded-xl transition-all ${
            selectedPeriod === 'quarter' ? 'bg-[#c99b35] text-white shadow-2xs' : 'text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          4ème Trimestre (T4)
        </button>
        <button
          type="button"
          onClick={() => setSelectedPeriod('year')}
          className={`px-3.5 py-1.5 rounded-xl transition-all ${
            selectedPeriod === 'year' ? 'bg-[#c99b35] text-white shadow-2xs' : 'text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Année 2026 Complète
        </button>
      </div>

      {/* 8 Strategic Answers (Section 16 Spec) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Combien avons-nous généré ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-[#0f172a]">{metrics.totalRevenue.toLocaleString()} FCFA</p>
          <span className="text-[10px] text-[#8e6816] font-semibold">Facturé sur devis</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Combien avons-nous encaissé ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-emerald-600">
            {metrics.totalCashReceived.toLocaleString()} FCFA
          </p>
          <span className="text-[10px] text-emerald-700 font-semibold">En banque et MoMo</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Combien avons-nous dépensé ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-red-600">{metrics.totalExpenses.toLocaleString()} FCFA</p>
          <span className="text-[10px] text-[#64748b]">Matières, extras, charges</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Bénéfice d'exploitation réel ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-[#8e6816]">
            +{metrics.operatingProfit.toLocaleString()} FCFA
          </p>
          <span className="text-[10px] text-emerald-600 font-bold">{metrics.profitMarginPct}% de marge nette</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Que nous doivent les clients ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-amber-600">
            {metrics.outstandingReceivables.toLocaleString()} FCFA
          </p>
          <span className="text-[10px] text-[#64748b]">Créances à relancer</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Que devons-nous aux fournisseurs ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-red-600">
            {metrics.outstandingPayables.toLocaleString()} FCFA
          </p>
          <span className="text-[10px] text-[#64748b]">Dettes à régler</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Trésorerie immédiate ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-blue-700">
            {metrics.availableCash.toLocaleString()} FCFA
          </p>
          <span className="text-[10px] text-[#64748b]">Disponibilités liquides</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] block font-bold uppercase">Recettes en alerte hausse ?</span>
          <p className="mt-1 font-serif text-xl font-bold text-amber-700">
            {recipes.filter((r) => r.hasPriceIncrease).length} recettes
          </p>
          <span className="text-[10px] text-amber-800 font-semibold">Hausse matière première</span>
        </div>
      </div>

      {/* Strategic Rankings Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Profitable Projects */}
        <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h3 className="font-serif text-sm font-bold text-[#0f172a] mb-3 flex items-center gap-2">
            <Award className="size-4 text-[#c99b35]" />
            <span>Palmarès des Projets par Contribution Nette</span>
          </h3>
          <div className="space-y-2 text-xs">
            {rankedProjects.map((p, idx) => {
              const actual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
              const profit = p.contractAmount - actual;
              const margin = p.contractAmount > 0 ? Math.round((profit / p.contractAmount) * 100) : 0;
              return (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3 flex justify-between items-center"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-[#8e6816] font-mono">#{idx + 1}</span>
                    <div>
                      <p className="font-bold text-[#0f172a]">{p.name}</p>
                      <p className="text-[10px] text-[#64748b]">
                        {p.guestCount} invités • {p.eventLocation}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">+{profit.toLocaleString()} FCFA</p>
                    <span className="text-[10px] font-mono font-bold text-[#8e6816]">{margin}% marge</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Spending Categories */}
        <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h3 className="font-serif text-sm font-bold text-[#0f172a] mb-3 flex items-center gap-2">
            <TrendingUp className="size-4 text-[#c99b35]" />
            <span>Répartition des Dépenses de l'Entreprise</span>
          </h3>
          <div className="space-y-2.5 text-xs">
            {[
              { cat: 'Achats alimentaires & ingrédients', amount: 3770000, pct: 44 },
              { cat: 'Brigade de cuisine & Extras en salle', amount: 1340000, pct: 16 },
              { cat: 'Salaires permanents (Direction, second)', amount: 1760000, pct: 21 },
              { cat: 'Boissons & Champagnes de gala', amount: 1090000, pct: 13 },
              { cat: 'Transport, matériel & logistique', amount: 460000, pct: 6 },
            ].map((item, idx) => (
              <div key={idx} className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-semibold text-[#0f172a]">{item.cat}</span>
                  <span className="font-mono text-[#0f172a] font-bold">
                    {item.amount.toLocaleString()} FCFA ({item.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#e2e8f0] overflow-hidden">
                  <div className="h-full rounded-full bg-[#c99b35]" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
