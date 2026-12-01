import React from 'react';
import {
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Wallet,
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Calendar,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const OwnerPerformancePage: React.FC = () => {
  const { metrics, projects, inventory, invoices, suppliers, recipes, setActiveTab } = useAdmin();

  // Price increase alerts
  const priceIncreasedRecipes = recipes.filter((r) => r.hasPriceIncrease);
  const lowStock = inventory.filter((i) => i.currentStock <= i.minimumStock);
  const overdueInvoices = invoices.filter((i) => i.status === 'overdue' || (i.status === 'partially_paid' && new Date(i.dueDate) < new Date()));
  const projectsOverBudget = projects.filter((p) => {
    const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
    return totalActual > p.approvedBudget && p.status !== 'completed' && p.status !== 'cancelled';
  });

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <div className="rounded-2xl border-2 border-[#c99b35] bg-gradient-to-r from-[#14110f] via-[#211a16] to-[#14110f] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#c99b35] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#090706]">
                Espace Direction Générale
              </span>
              <span className="text-xs text-[#a89b8d]">Pilotage Financier & Stratégique</span>
            </div>
            <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
              My Business Performance — Chef Afah
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#d6c7b2] max-w-2xl">
              Vision consolidée en temps réel de la rentabilité, de la trésorerie nette et des risques d’exploitation pour Royal Flavor by AFA.
            </p>
          </div>

          {/* Health Status Indicator Badge */}
          <div className="flex items-center gap-3 rounded-xl border border-[#2b2420] bg-[#0d0b0a] p-3.5">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-bold text-lg ${
                metrics.healthStatus === 'green'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : metrics.healthStatus === 'orange'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}
            >
              {metrics.healthStatus === 'green' ? '🟢' : metrics.healthStatus === 'orange' ? '🟠' : '🔴'}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-[#a89b8d]">
                Indice de santé financière
              </p>
              <p className={`font-serif text-sm font-bold ${
                metrics.healthStatus === 'green' ? 'text-emerald-300' : metrics.healthStatus === 'orange' ? 'text-amber-300' : 'text-red-400'
              }`}>
                Statut : {metrics.healthStatus.toUpperCase()}
              </p>
              <p className="text-[11px] text-[#d6c7b2] mt-0.5 max-w-xs">{metrics.healthMessage}</p>
            </div>
          </div>
        </div>
      </div>

      {/* The 6 Big Questions (Section 18 Requirements) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. Money Available */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">1. Argent Réellement Disponible</span>
            <Wallet className="size-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-emerald-400">
            {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs space-y-1 text-[#d6c7b2]">
            <div className="flex justify-between">
              <span className="text-[#a89b8d]">Banque BICEC & Afriland :</span>
              <strong className="text-white">{metrics.bankBalances.toLocaleString()} FCFA</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a89b8d]">Comptes Mobile Money (MTN/Orange) :</span>
              <strong className="text-white">{metrics.mobileMoneyBalances.toLocaleString()} FCFA</strong>
            </div>
          </div>
        </div>

        {/* 2. Customer Receivables */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">2. Ce que les Clients nous Doivent</span>
            <ArrowUpRight className="size-4 text-amber-400" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-amber-400">
            {metrics.outstandingReceivables.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs flex justify-between items-center text-[#d6c7b2]">
            <span className="text-[#a89b8d]">{overdueInvoices.length} dossier(s) avec solde à percevoir</span>
            <button
              type="button"
              onClick={() => setActiveTab('quotations_invoices')}
              className="text-[#c99b35] hover:underline font-bold text-[11px]"
            >
              Relancer →
            </button>
          </div>
        </div>

        {/* 3. Supplier Payables */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">3. Ce que nous Devons aux Fournisseurs</span>
            <ArrowDownRight className="size-4 text-red-400" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-red-400">
            {metrics.outstandingPayables.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs flex justify-between items-center text-[#d6c7b2]">
            <span className="text-[#a89b8d]">Couverture trésorerie : {Math.round((metrics.availableCash / (metrics.outstandingPayables || 1)) * 100)}%</span>
            <button
              type="button"
              onClick={() => setActiveTab('suppliers')}
              className="text-[#c99b35] hover:underline font-bold text-[11px]"
            >
              Échéancier →
            </button>
          </div>
        </div>

        {/* 4. Operating Profit & Margin */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">4. Bénéfice Net d’Exploitation</span>
            <TrendingUp className="size-4 text-[#c99b35]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-[#c99b35]">
            {metrics.operatingProfit.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs flex justify-between text-[#d6c7b2]">
            <span className="text-[#a89b8d]">Taux de rentabilité :</span>
            <strong className="text-emerald-400 font-bold">{metrics.profitMarginPct}%</strong>
          </div>
        </div>

        {/* 5. Pipeline of Confirmed Business */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">5. Carnet de Commandes Confirmé</span>
            <Calendar className="size-4 text-blue-400" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-blue-300">
            {metrics.confirmedProjectsValue.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs flex justify-between text-[#d6c7b2]">
            <span className="text-[#a89b8d]">Revenus restants à encaisser :</span>
            <strong className="text-white">{metrics.expectedRevenueUpcoming.toLocaleString()} FCFA</strong>
          </div>
        </div>

        {/* 6. Stock & Assets Valuation */}
        <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#a89b8d]">
            <span className="text-xs uppercase tracking-wider font-semibold">6. Valeur des Stocks en Réserve</span>
            <Building2 className="size-4 text-[#c99b35]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-white">
            {metrics.inventoryValuation.toLocaleString()} <span className="text-xs font-sans text-[#c99b35]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#2b2420] text-xs flex justify-between text-[#d6c7b2]">
            <span className="text-[#a89b8d]">Articles critiques :</span>
            <strong className={lowStock.length > 0 ? 'text-amber-400' : 'text-emerald-400'}>{lowStock.length} sous le seuil</strong>
          </div>
        </div>
      </div>

      {/* Strategic Management Alerts (Section 18 Spec) */}
      <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-6 shadow-xl space-y-4">
        <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
          <AlertTriangle className="size-4 text-[#c99b35]" />
          <span>Alertes Opérationnelles & Décisions de Gestion Requises</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Price Increase Alert */}
          {priceIncreasedRecipes.map((r) => (
            <div key={r.id} className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-300">📈 Hausse matière première détectée</span>
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">Recette impactée</span>
              </div>
              <p className="text-white font-serif text-sm font-semibold mt-1">{r.name}</p>
              <p className="text-[11px] text-[#d6c7b2] mt-0.5">
                Le coût par portion est passé de {r.previousCostPerServing?.toLocaleString()} FCFA à{' '}
                <strong className="text-amber-300">{r.totalCostPerServing.toLocaleString()} FCFA</strong>.
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-amber-500/20">
                <span>Prix vente conseillé : <strong>{r.recommendedSellingPrice.toLocaleString()} FCFA</strong></span>
                <button
                  type="button"
                  onClick={() => setActiveTab('recipes')}
                  className="font-bold text-[#c99b35] hover:underline"
                >
                  Ajuster le tarif →
                </button>
              </div>
            </div>
          ))}

          {/* Budget Overruns Alert */}
          {projectsOverBudget.length > 0 ? (
            projectsOverBudget.map((p) => {
              const actual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
              const overrun = actual - p.approvedBudget;
              return (
                <div key={p.id} className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-red-300">🚨 Dépassement budgétaire sur événement</span>
                    <span className="font-mono text-[10px] text-red-300">{p.reference}</span>
                  </div>
                  <p className="text-white font-serif text-sm font-semibold mt-1">{p.name}</p>
                  <p className="text-[11px] text-[#d6c7b2] mt-0.5">
                    Dépenses réelles : {actual.toLocaleString()} FCFA (Dépassement de{' '}
                    <strong className="text-red-400">+{overrun.toLocaleString()} FCFA</strong>).
                  </p>
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="font-bold text-red-300 hover:underline text-[11px]"
                    >
                      Audit financier du projet →
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 flex items-center gap-3">
              <ShieldCheck className="size-6 text-emerald-400 shrink-0" />
              <div>
                <p className="font-bold text-emerald-300">Budgets événements maîtrisés</p>
                <p className="text-[11px] text-[#d6c7b2]">Aucun projet en cours ne dépasse son plafond de dépenses approuvé.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Supplier & Project Profitability Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Profitable Projects */}
        <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <h4 className="font-serif text-sm font-bold text-white mb-3">
            Rentabilité par Événement Traiteur
          </h4>
          <div className="space-y-2.5">
            {projects.map((p) => {
              const actual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
              const profit = p.contractAmount - actual;
              const margin = p.contractAmount > 0 ? Math.round((profit / p.contractAmount) * 100) : 0;
              return (
                <div key={p.id} className="rounded-lg bg-[#1a1513] p-3 flex items-center justify-between text-xs">
                  <div className="min-w-0 flex-1 pr-3">
                    <p className="font-bold text-white truncate">{p.name}</p>
                    <p className="text-[11px] text-[#a89b8d]">{p.guestCount} pers. • Contrat : {p.contractAmount.toLocaleString()} FCFA</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-emerald-400">+{profit.toLocaleString()} FCFA</p>
                    <span className="font-mono text-[10px] text-[#c99b35] font-bold">{margin}% marge</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Suppliers Outstandings */}
        <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <h4 className="font-serif text-sm font-bold text-white mb-3">
            Engagements Fournisseurs & Volumes Achetés
          </h4>
          <div className="space-y-2.5">
            {suppliers.map((s) => (
              <div key={s.id} className="rounded-lg bg-[#1a1513] p-3 flex items-center justify-between text-xs">
                <div className="min-w-0 flex-1 pr-3">
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-white truncate">{s.name}</p>
                    {s.isPreferred && <span className="rounded bg-gold/20 px-1 py-0.2 text-[9px] text-[#c99b35] font-bold">Privilégié</span>}
                  </div>
                  <p className="text-[11px] text-[#a89b8d]">Total achats : {s.totalPurchased.toLocaleString()} FCFA</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] text-[#a89b8d]">Dette à payer :</p>
                  <p className={`font-bold ${s.outstandingPayable > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {s.outstandingPayable.toLocaleString()} FCFA
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
