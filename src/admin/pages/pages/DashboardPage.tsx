import React from 'react';
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Wallet,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ArrowUpRight,
  FileText,
  Utensils,
  BookOpen,
  Sparkles,
  Users,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const DashboardPage: React.FC = () => {
  const { metrics, projects, inventory, invoices, setActiveTab, executeE2E100GuestsSimulation } = useAdmin();

  const confirmedProjects = projects.filter((p) => p.status === 'confirmed' || p.status === 'in_preparation');
  const lowStock = inventory.filter((i) => i.currentStock <= i.minimumStock);
  const overdueInvoices = invoices.filter(
    (i) => i.status === 'overdue' || (i.status === 'partially_paid' && new Date(i.dueDate) < new Date())
  );

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Welcome Banner - White SaaS with Gold Subtle Accent */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white border border-[#e2e8f0] p-6 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#fbf3df] border border-[#c99b35]/30 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8e6816]">
              Centre de Commandement
            </span>
            <span className="text-xs text-[#64748b]">
              Aujourd’hui : {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#14110f]">
            Tableau de Bord Général — Royal Flavor by AFA
          </h2>
          <p className="mt-1 text-xs text-[#64748b] max-w-2xl">
            Vue synthétique des performances financières, de la trésorerie disponible et des événements traiteur en cours au Cameroun.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={executeE2E100GuestsSimulation}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 shadow-2xs transition-all"
            title="Exécuter automatiquement le cycle complet de 25 étapes pour une réception de 100 invités (Section 25)"
          >
            <Sparkles className="size-4 text-emerald-600" />
            <span>Tester Cycle 100 Pax (Sec. 25)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('owner_performance')}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110 transition-all"
          >
            <TrendingUp className="size-4" />
            <span>My Business Performance</span>
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Financial Indicators Grid (Section 4 Requirements) - White SaaS Cards */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#8e6816] mb-3">
          Indicateurs Financiers Clés (FCFA)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Revenue */}
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-[#64748b]">
              <span className="text-xs font-semibold">Chiffre d’affaires facturé</span>
              <DollarSign className="size-4 text-[#c99b35]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-[#0f172a]">
              {metrics.totalRevenue.toLocaleString()} <span className="text-xs font-sans text-[#8e6816]">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-600 font-semibold">
              Sur devis & contrats validés
            </p>
          </div>

          {/* Cash Received */}
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-[#64748b]">
              <span className="text-xs font-semibold">Argent Réellement Encaissé</span>
              <Wallet className="size-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-emerald-600">
              {metrics.totalCashReceived.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-[#64748b]">
              Banques & Mobile Money
            </p>
          </div>

          {/* Operating Profit */}
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-[#64748b]">
              <span className="text-xs font-semibold">Bénéfice d’Exploitation</span>
              <TrendingUp className="size-4 text-[#c99b35]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-[#8e6816]">
              {metrics.operatingProfit.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-600 font-semibold">
              Marge nette : {metrics.profitMarginPct}%
            </p>
          </div>

          {/* Available Cash */}
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-[#64748b]">
              <span className="text-xs font-semibold">Trésorerie Immédiate</span>
              <CreditCard className="size-4 text-blue-600" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-blue-700">
              {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-[#0f172a]">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-[#64748b]">
              BICEC + Afriland + MoMo
            </p>
          </div>
        </div>

        {/* Secondary Financial Strip */}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
          <div className="rounded-xl bg-white border border-[#e2e8f0] p-3.5 shadow-2xs">
            <span className="text-[#64748b] text-[11px]">Créances clients à recouvrer</span>
            <p className="font-bold text-amber-600 text-sm mt-1">{metrics.outstandingReceivables.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-xl bg-white border border-[#e2e8f0] p-3.5 shadow-2xs">
            <span className="text-[#64748b] text-[11px]">Dettes fournisseurs à régler</span>
            <p className="font-bold text-red-600 text-sm mt-1">{metrics.outstandingPayables.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-xl bg-white border border-[#e2e8f0] p-3.5 shadow-2xs">
            <span className="text-[#64748b] text-[11px]">Valeur du stock en réserve</span>
            <p className="font-bold text-[#0f172a] text-sm mt-1">{metrics.inventoryValuation.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-xl bg-white border border-[#e2e8f0] p-3.5 shadow-2xs">
            <span className="text-[#64748b] text-[11px]">Chiffre d’affaires à venir (confirmé)</span>
            <p className="font-bold text-[#8e6816] text-sm mt-1">{metrics.expectedRevenueUpcoming.toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>

      {/* Operational Indicators & Live Projects */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Confirmed / Ongoing Events */}
        <div className="lg:col-span-2 rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-[#c99b35]" />
              <h4 className="font-serif text-sm font-bold text-[#0f172a]">
                Événements & Projets Traiteur en Cours
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className="text-xs font-semibold text-[#8e6816] hover:underline"
            >
              Voir tous les projets →
            </button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map((p) => {
              const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
              const budgetPct = p.approvedBudget > 0 ? Math.round((totalActual / p.approvedBudget) * 100) : 0;
              const isOverBudget = totalActual > p.approvedBudget;

              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 transition-all hover:bg-white hover:border-[#c99b35]/60 hover:shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#8e6816] font-bold">{p.reference}</span>
                        <span className="rounded-full bg-white border border-[#e2e8f0] px-2 py-0.5 text-[10px] font-semibold text-[#334155]">
                          {p.guestCount} invités
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            p.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : p.status === 'in_progress'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>
                      <h5 className="mt-1 font-serif text-sm font-bold text-[#0f172a]">{p.name}</h5>
                      <p className="text-xs text-[#64748b]">
                        {p.eventLocation} • Date : {p.eventDate}
                      </p>
                    </div>

                    <div className="text-right sm:shrink-0">
                      <p className="font-serif text-sm font-bold text-[#8e6816]">
                        {p.contractAmount.toLocaleString()} FCFA
                      </p>
                      <p className="text-[11px] text-[#64748b]">
                        Reçu : {p.paymentsReceived.toLocaleString()} FCFA
                      </p>
                    </div>
                  </div>

                  {/* Budget Utilization Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-[#64748b]">Consommation budget dépenses</span>
                      <span className={isOverBudget ? 'font-bold text-red-600' : 'text-[#334155]'}>
                        {totalActual.toLocaleString()} / {p.approvedBudget.toLocaleString()} FCFA ({budgetPct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#e2e8f0] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isOverBudget ? 'bg-red-500' : budgetPct > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                        style={{ width: `${Math.min(100, budgetPct)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Alerts & Quick Actions */}
        <div className="space-y-6">
          {/* Alerts Card */}
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
            <h4 className="font-serif text-sm font-bold text-[#0f172a] flex items-center gap-2 border-b border-[#f1f5f9] pb-3 mb-3">
              <AlertTriangle className="size-4 text-[#c99b35]" />
              <span>Points d’Attention Immédiats</span>
            </h4>

            <div className="space-y-3 text-xs">
              {lowStock.length > 0 && (
                <div
                  onClick={() => setActiveTab('inventory')}
                  className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 cursor-pointer hover:bg-amber-100/70 transition-colors"
                >
                  <p className="font-bold text-amber-900">
                    ⚠️ {lowStock.length} article(s) sous le seuil d’alerte
                  </p>
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    {lowStock.map((l) => l.name).slice(0, 2).join(', ')}...
                  </p>
                </div>
              )}

              {overdueInvoices.length > 0 && (
                <div
                  onClick={() => setActiveTab('quotations_invoices')}
                  className="rounded-2xl border border-red-200 bg-red-50/80 p-3.5 cursor-pointer hover:bg-red-100/70 transition-colors"
                >
                  <p className="font-bold text-red-900">
                    💳 {overdueInvoices.length} facture(s) en attente de solde
                  </p>
                  <p className="text-[11px] text-red-800 mt-0.5">
                    Total dû : {metrics.outstandingReceivables.toLocaleString()} FCFA
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5">
                <p className="font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-emerald-600" /> {confirmedProjects.length} événements confirmés
                </p>
                <p className="text-[11px] text-emerald-800 mt-0.5">
                  Prochain : {confirmedProjects[0]?.name || 'Planning à jour'}
                </p>
              </div>
            </div>
          </div>

          {/* Shortcuts Panel */}
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
            <h4 className="font-serif text-sm font-bold text-[#0f172a] mb-3">
              Accès Rapides
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('customers')}
                className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 text-left text-[#334155] hover:border-[#c99b35] hover:bg-white transition-all shadow-2xs"
              >
                <Users className="size-4 text-[#c99b35] mb-1" />
                <span className="font-semibold block">Base Clients</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quotations_invoices')}
                className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 text-left text-[#334155] hover:border-[#c99b35] hover:bg-white transition-all shadow-2xs"
              >
                <FileText className="size-4 text-[#c99b35] mb-1" />
                <span className="font-semibold block">Nouveau Devis</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('recipes')}
                className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 text-left text-[#334155] hover:border-[#c99b35] hover:bg-white transition-all shadow-2xs"
              >
                <Utensils className="size-4 text-[#c99b35] mb-1" />
                <span className="font-semibold block">Coûts Recettes</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('accounting')}
                className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 text-left text-[#334155] hover:border-[#c99b35] hover:bg-white transition-all shadow-2xs"
              >
                <BookOpen className="size-4 text-[#c99b35] mb-1" />
                <span className="font-semibold block">Comptabilité</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
