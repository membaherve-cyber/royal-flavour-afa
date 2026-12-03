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
  const overdueInvoices = invoices.filter(
    (i) => i.status === 'overdue' || (i.status === 'partially_paid' && new Date(i.dueDate) < new Date())
  );
  const projectsOverBudget = projects.filter((p) => {
    const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
    return totalActual > p.approvedBudget && p.status !== 'completed' && p.status !== 'cancelled';
  });

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Executive Header - Clean White SaaS Card */}
      <div className="rounded-3xl border-2 border-[#c99b35]/60 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#fbf3df] border border-[#c99b35]/40 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#8e6816]">
                Espace Direction Générale
              </span>
              <span className="text-xs text-[#64748b]">Pilotage Financier & Stratégique</span>
            </div>
            <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#14110f]">
              My Business Performance — Chef Afah
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] max-w-2xl leading-relaxed">
              Vision consolidée en temps réel de la rentabilité, de la trésorerie nette et des risques d’exploitation pour Royal Flavor by AFA.
            </p>
          </div>

          {/* Health Status Indicator Badge */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 shadow-2xs">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-2xl font-bold text-xl ${
                metrics.healthStatus === 'green'
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  : metrics.healthStatus === 'orange'
                  ? 'bg-amber-100 text-amber-700 border border-amber-200'
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}
            >
              {metrics.healthStatus === 'green' ? '🟢' : metrics.healthStatus === 'orange' ? '🟠' : '🔴'}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-bold text-[#64748b]">
                Indice de santé financière
              </p>
              <p
                className={`font-serif text-base font-bold ${
                  metrics.healthStatus === 'green'
                    ? 'text-emerald-700'
                    : metrics.healthStatus === 'orange'
                    ? 'text-amber-700'
                    : 'text-red-700'
                }`}
              >
                Statut : {metrics.healthStatus.toUpperCase()}
              </p>
              <p className="text-[11px] text-[#475569] mt-0.5 max-w-xs leading-normal">{metrics.healthMessage}</p>
            </div>
          </div>
        </div>
      </div>

      {/* The 6 Big Questions (Section 18 Requirements) - Clean White SaaS Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. Money Available */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">1. Argent Réellement Disponible</span>
            <Wallet className="size-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-emerald-600">
            {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs space-y-1.5 text-[#475569]">
            <div className="flex justify-between">
              <span className="text-[#64748b]">Banque BICEC & Afriland :</span>
              <strong className="text-[#0f172a]">{metrics.bankBalances.toLocaleString()} FCFA</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Comptes Mobile Money (MTN/Orange) :</span>
              <strong className="text-[#0f172a]">{metrics.mobileMoneyBalances.toLocaleString()} FCFA</strong>
            </div>
          </div>
        </div>

        {/* 2. Customer Receivables */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">2. Ce que les Clients nous Doivent</span>
            <ArrowUpRight className="size-4 text-amber-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-amber-600">
            {metrics.outstandingReceivables.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs flex justify-between items-center text-[#475569]">
            <span className="text-[#64748b]">{overdueInvoices.length} dossier(s) à recouvrer</span>
            <button
              type="button"
              onClick={() => setActiveTab('quotations_invoices')}
              className="text-[#8e6816] hover:underline font-bold text-[11px]"
            >
              Relancer →
            </button>
          </div>
        </div>

        {/* 3. Supplier Payables */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">3. Ce que nous Devons aux Grossistes</span>
            <ArrowDownRight className="size-4 text-red-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-red-600">
            {metrics.outstandingPayables.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs flex justify-between items-center text-[#475569]">
            <span className="text-[#64748b]">
              Couverture trésorerie : {Math.round((metrics.availableCash / (metrics.outstandingPayables || 1)) * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setActiveTab('suppliers')}
              className="text-[#8e6816] hover:underline font-bold text-[11px]"
            >
              Échéancier →
            </button>
          </div>
        </div>

        {/* 4. Operating Profit & Margin */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">4. Bénéfice Net d’Exploitation</span>
            <TrendingUp className="size-4 text-[#c99b35]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-[#8e6816]">
            {metrics.operatingProfit.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs flex justify-between text-[#475569]">
            <span className="text-[#64748b]">Taux de rentabilité globale :</span>
            <strong className="text-emerald-600 font-bold">{metrics.profitMarginPct}%</strong>
          </div>
        </div>

        {/* 5. Pipeline of Confirmed Business */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">5. Carnet de Commandes Confirmé</span>
            <Calendar className="size-4 text-blue-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-blue-700">
            {metrics.confirmedProjectsValue.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs flex justify-between text-[#475569]">
            <span className="text-[#64748b]">Revenus restants à percevoir :</span>
            <strong className="text-[#0f172a]">{metrics.expectedRevenueUpcoming.toLocaleString()} FCFA</strong>
          </div>
        </div>

        {/* 6. Stock & Assets Valuation */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-xs uppercase tracking-wider font-bold">6. Valeur des Stocks en Réserve</span>
            <Building2 className="size-4 text-[#c99b35]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-[#0f172a]">
            {metrics.inventoryValuation.toLocaleString()} <span className="text-xs font-sans text-[#8e6816]">FCFA</span>
          </p>
          <div className="mt-3 pt-3 border-t border-[#f1f5f9] text-xs flex justify-between text-[#475569]">
            <span className="text-[#64748b]">Articles sous seuil :</span>
            <strong className={lowStock.length > 0 ? 'text-amber-600 font-bold' : 'text-emerald-600'}>
              {lowStock.length} alertes
            </strong>
          </div>
        </div>
      </div>

      {/* Strategic Alerts */}
      <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs space-y-4">
        <h3 className="font-serif text-base font-bold text-[#0f172a] flex items-center gap-2">
          <AlertTriangle className="size-4 text-[#c99b35]" />
          <span>Alertes Opérationnelles & Décisions de Gestion Requises</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
          {/* Price Increase Alert */}
          {priceIncreasedRecipes.map((r) => (
            <div key={r.id} className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-900">📈 Hausse matière première détectée</span>
                <span className="rounded-full bg-amber-200/70 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                  Recette impactée
                </span>
              </div>
              <p className="text-[#0f172a] font-serif text-sm font-bold mt-1">{r.name}</p>
              <p className="text-[11px] text-[#475569] mt-0.5">
                Le coût par portion est passé de {r.previousCostPerServing?.toLocaleString()} FCFA à{' '}
                <strong className="text-amber-900">{r.totalCostPerServing.toLocaleString()} FCFA</strong>.
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-amber-200/60">
                <span>
                  Prix conseillé : <strong>{r.recommendedSellingPrice.toLocaleString()} FCFA</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('recipes')}
                  className="font-bold text-[#8e6816] hover:underline"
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
                <div key={p.id} className="rounded-2xl border border-red-200 bg-red-50/80 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-red-900">🚨 Dépassement budgétaire sur événement</span>
                    <span className="font-mono text-[10px] text-red-800 font-bold">{p.reference}</span>
                  </div>
                  <p className="text-[#0f172a] font-serif text-sm font-bold mt-1">{p.name}</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">
                    Dépenses réelles : {actual.toLocaleString()} FCFA (Dépassement de{' '}
                    <strong className="text-red-700 font-bold">+{overrun.toLocaleString()} FCFA</strong>).
                  </p>
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="font-bold text-red-700 hover:underline text-[11px]"
                    >
                      Audit financier du projet →
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 flex items-center gap-3">
              <ShieldCheck className="size-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-emerald-950">Budgets événements maîtrisés</p>
                <p className="text-[11px] text-emerald-800">
                  Aucun projet en cours ne dépasse son plafond de dépenses approuvé.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Supplier & Project Profitability Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Profitable Projects */}
        <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h4 className="font-serif text-sm font-bold text-[#0f172a] mb-3">
            Rentabilité par Événement Traiteur
          </h4>
          <div className="space-y-2.5">
            {projects.map((p) => {
              const actual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
              const profit = p.contractAmount - actual;
              const margin = p.contractAmount > 0 ? Math.round((profit / p.contractAmount) * 100) : 0;
              return (
                <div
                  key={p.id}
                  className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 flex items-center justify-between text-xs"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <p className="font-bold text-[#0f172a] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#64748b]">
                      {p.guestCount} pers. • Contrat : {p.contractAmount.toLocaleString()} FCFA
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-emerald-600">+{profit.toLocaleString()} FCFA</p>
                    <span className="font-mono text-[10px] text-[#8e6816] font-bold">{margin}% marge</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Suppliers Outstandings */}
        <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h4 className="font-serif text-sm font-bold text-[#0f172a] mb-3">
            Engagements Fournisseurs & Volumes Achetés
          </h4>
          <div className="space-y-2.5">
            {suppliers.map((s) => (
              <div
                key={s.id}
                className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 flex items-center justify-between text-xs"
              >
                <div className="min-w-0 flex-1 pr-3">
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-[#0f172a] truncate">{s.name}</p>
                    {s.isPreferred && (
                      <span className="rounded bg-[#fbf3df] border border-[#c99b35]/30 px-1.5 py-0.2 text-[9px] text-[#8e6816] font-bold">
                        Privilégié
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#64748b]">
                    Total achats : {s.totalPurchased.toLocaleString()} FCFA
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] text-[#64748b]">Dette à payer :</p>
                  <p
                    className={`font-bold ${
                      s.outstandingPayable > 0 ? 'text-red-600' : 'text-emerald-600'
                    }`}
                  >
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
