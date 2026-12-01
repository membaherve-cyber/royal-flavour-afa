import React from 'react';
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Wallet,
  AlertTriangle,
  Users,
  Calendar,
  CheckCircle2,
  ArrowUpRight,
  FileText,
  Utensils,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const DashboardPage: React.FC = () => {
  const { metrics, projects, inventory, invoices, setActiveTab, executeE2E100GuestsSimulation } = useAdmin();

  const confirmedProjects = projects.filter((p) => p.status === 'confirmed' || p.status === 'in_preparation');
  const lowStock = inventory.filter((i) => i.currentStock <= i.minimumStock);
  const overdueInvoices = invoices.filter((i) => i.status === 'overdue' || (i.status === 'partially_paid' && new Date(i.dueDate) < new Date()));

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#1a1513] via-[#241c18] to-[#14110f] border border-[#c99b35]/30 p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#c99b35]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c99b35]">
              Centre de Commandement
            </span>
            <span className="text-xs text-[#a89b8d]">Aujourd’hui : {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white">
            Tableau de Bord Général — Royal Flavor by AFA
          </h2>
          <p className="mt-1 text-xs text-[#d6c7b2] max-w-2xl">
            Vue synthétique des performances financières, de la trésorerie disponible et des événements traiteur en cours au Cameroun.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={executeE2E100GuestsSimulation}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 shadow transition-all"
            title="Exécuter automatiquement le cycle complet de 25 étapes pour une réception de 100 invités (Section 25)"
          >
            <Sparkles className="size-4 text-emerald-400" />
            <span>Tester Cycle 100 Pax (Sec. 25)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('owner_performance')}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow-lg hover:brightness-110 transition-all"
          >
            <TrendingUp className="size-4" />
            <span>My Business Performance</span>
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Financial Indicators Grid (Section 4 Requirements) */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#c99b35] mb-3">
          Indicateurs Financiers Clés (FCFA)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Revenue */}
          <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5 shadow-md">
            <div className="flex items-center justify-between text-[#a89b8d]">
              <span className="text-xs">Chiffre d’affaires facturé</span>
              <DollarSign className="size-4 text-[#c99b35]" />
            </div>
            <p className="mt-2 font-serif text-xl font-bold text-white">
              {metrics.totalRevenue.toLocaleString()} <span className="text-xs font-sans text-[#c99b35]">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-400">
              Sur devis & contrats validés
            </p>
          </div>

          {/* Cash Received */}
          <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5 shadow-md">
            <div className="flex items-center justify-between text-[#a89b8d]">
              <span className="text-xs">Argent Réellement Encaissé</span>
              <Wallet className="size-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-serif text-xl font-bold text-emerald-400">
              {metrics.totalCashReceived.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-[#a89b8d]">
              Banques & Mobile Money
            </p>
          </div>

          {/* Operating Profit */}
          <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5 shadow-md">
            <div className="flex items-center justify-between text-[#a89b8d]">
              <span className="text-xs">Bénéfice d’Exploitation</span>
              <TrendingUp className="size-4 text-[#c99b35]" />
            </div>
            <p className="mt-2 font-serif text-xl font-bold text-[#c99b35]">
              {metrics.operatingProfit.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-400 font-semibold">
              Marge opérationnelle : {metrics.profitMarginPct}%
            </p>
          </div>

          {/* Available Cash */}
          <div className="rounded-xl border border-[#2b2420] bg-[#14110f] p-4.5 shadow-md">
            <div className="flex items-center justify-between text-[#a89b8d]">
              <span className="text-xs">Trésorerie Immédiate</span>
              <CreditCard className="size-4 text-blue-400" />
            </div>
            <p className="mt-2 font-serif text-xl font-bold text-blue-300">
              {metrics.availableCash.toLocaleString()} <span className="text-xs font-sans text-white">FCFA</span>
            </p>
            <p className="mt-1 text-[11px] text-[#a89b8d]">
              BICEC + Afriland + MoMo
            </p>
          </div>
        </div>

        {/* Secondary Financial Strip */}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
          <div className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-3">
            <span className="text-[#a89b8d] text-[11px]">Créances clients à recouvrer</span>
            <p className="font-bold text-amber-400 mt-1">{metrics.outstandingReceivables.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-3">
            <span className="text-[#a89b8d] text-[11px]">Dettes fournisseurs à régler</span>
            <p className="font-bold text-red-400 mt-1">{metrics.outstandingPayables.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-3">
            <span className="text-[#a89b8d] text-[11px]">Valeur du stock en réserve</span>
            <p className="font-bold text-white mt-1">{metrics.inventoryValuation.toLocaleString()} FCFA</p>
          </div>
          <div className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-3">
            <span className="text-[#a89b8d] text-[11px]">Chiffre d’affaires à venir (confirmé)</span>
            <p className="font-bold text-[#c99b35] mt-1">{metrics.expectedRevenueUpcoming.toLocaleString()} FCFA</p>
          </div>
        </div>
      </div>

      {/* Operational Indicators & Live Projects */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Confirmed / Ongoing Events */}
        <div className="lg:col-span-2 rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-[#c99b35]" />
              <h4 className="font-serif text-sm font-bold text-white">
                Événements & Projets Traiteur en Cours
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className="text-xs font-semibold text-[#c99b35] hover:underline"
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
                  className="rounded-xl border border-[#2b2420] bg-[#1a1513] p-4 transition-all hover:border-[#c99b35]/40"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#c99b35] font-bold">{p.reference}</span>
                        <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-semibold text-white">
                          {p.guestCount} invités
                        </span>
                        <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                          p.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : p.status === 'in_progress'
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {p.status}
                        </span>
                      </div>
                      <h5 className="mt-1 font-serif text-sm font-bold text-white">{p.name}</h5>
                      <p className="text-xs text-[#a89b8d]">{p.eventLocation} • Date : {p.eventDate}</p>
                    </div>

                    <div className="text-right sm:shrink-0">
                      <p className="font-serif text-sm font-bold text-[#c99b35]">
                        {p.contractAmount.toLocaleString()} FCFA
                      </p>
                      <p className="text-[11px] text-[#a89b8d]">
                        Reçu : {p.paymentsReceived.toLocaleString()} FCFA
                      </p>
                    </div>
                  </div>

                  {/* Budget Utilization Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-[#a89b8d]">Consommation budget dépenses</span>
                      <span className={isOverBudget ? 'font-bold text-red-400' : 'text-[#d6c7b2]'}>
                        {totalActual.toLocaleString()} / {p.approvedBudget.toLocaleString()} FCFA ({budgetPct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#2b2420] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isOverBudget ? 'bg-red-500' : budgetPct > 80 ? 'bg-amber-400' : 'bg-emerald-400'}`}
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
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
            <h4 className="font-serif text-sm font-bold text-white flex items-center gap-2 border-b border-[#2b2420] pb-3 mb-3">
              <AlertTriangle className="size-4 text-[#c99b35]" />
              <span>Points d’Attention Immédiats</span>
            </h4>

            <div className="space-y-3">
              {lowStock.length > 0 && (
                <div
                  onClick={() => setActiveTab('inventory')}
                  className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 cursor-pointer hover:bg-amber-500/20 transition-colors"
                >
                  <p className="font-bold text-xs text-amber-300">
                    ⚠️ {lowStock.length} article(s) sous le seuil d’alerte
                  </p>
                  <p className="text-[11px] text-[#d6c7b2] mt-0.5">
                    {lowStock.map((l) => l.name).slice(0, 2).join(', ')}...
                  </p>
                </div>
              )}

              {overdueInvoices.length > 0 && (
                <div
                  onClick={() => setActiveTab('quotations_invoices')}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 cursor-pointer hover:bg-red-500/20 transition-colors"
                >
                  <p className="font-bold text-xs text-red-300">
                    💳 {overdueInvoices.length} facture(s) en attente de solde
                  </p>
                  <p className="text-[11px] text-[#d6c7b2] mt-0.5">
                    Total dû : {metrics.outstandingReceivables.toLocaleString()} FCFA
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <p className="font-bold text-xs text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5" /> {confirmedProjects.length} événements confirmés
                </p>
                <p className="text-[11px] text-[#d6c7b2] mt-0.5">
                  Prochain : {confirmedProjects[0]?.name || 'Planning à jour'}
                </p>
              </div>
            </div>
          </div>

          {/* Shortcuts Panel */}
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg">
            <h4 className="font-serif text-sm font-bold text-white mb-3">
              Accès Rapides
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('customers')}
                className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-2.5 text-left text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
              >
                <Users className="size-4 text-[#c99b35] mb-1" />
                <span>Base Clients</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quotations_invoices')}
                className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-2.5 text-left text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
              >
                <FileText className="size-4 text-[#c99b35] mb-1" />
                <span>Nouveau Devis</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('recipes')}
                className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-2.5 text-left text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
              >
                <Utensils className="size-4 text-[#c99b35] mb-1" />
                <span>Coûts Recettes</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('accounting')}
                className="rounded-lg bg-[#1a1513] border border-[#2b2420] p-2.5 text-left text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
              >
                <BookOpen className="size-4 text-[#c99b35] mb-1" />
                <span>Comptabilité</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
