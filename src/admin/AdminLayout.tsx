import React, { useState } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Calendar,
  FileText,
  Utensils,
  Package,
  Truck,
  ShoppingCart,
  UserCheck,
  Receipt,
  BookOpen,
  BarChart3,
  Settings,
  Bell,
  Plus,
  ArrowLeft,
  Menu,
  X,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAdmin } from './AdminContext';
import { UserRole } from './types';
import royalLogo from '../assets/royal-flavors-logo.png';

interface AdminLayoutProps {
  onExitAdmin: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onExitAdmin, children }) => {
  const { activeTab, setActiveTab, metrics, currentUser, setCurrentUser, inventory, invoices, projects, toast, dismissToast } = useAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [quickActionOpen, setQuickActionOpen] = useState(false);

  // Compute live alerts
  const lowStockItems = inventory.filter((i) => i.currentStock <= i.minimumStock);
  const overdueInvoices = invoices.filter((inv) => inv.status === 'overdue' || (inv.status === 'partially_paid' && new Date(inv.dueDate) < new Date()));
  const budgetAlertProjects = projects.filter((p) => {
    const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
    return totalActual > p.approvedBudget && p.status !== 'completed' && p.status !== 'cancelled';
  });

  const totalAlertsCount = lowStockItems.length + overdueInvoices.length + budgetAlertProjects.length;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'owner_performance', label: 'My Business Performance', icon: TrendingUp, highlight: true },
    { id: 'customers', label: 'Clients & CRM', icon: Users },
    { id: 'projects', label: 'Projets & Événements', icon: Calendar },
    { id: 'quotations_invoices', label: 'Devis & Factures', icon: FileText },
    { id: 'operations', label: 'Opérations & Production', icon: Utensils },
    { id: 'recipes', label: 'Fiches Recettes & Coûts', icon: Utensils },
    { id: 'inventory', label: 'Stocks & Inventaire', icon: Package, badge: lowStockItems.length },
    { id: 'suppliers', label: 'Fournisseurs & Prix', icon: Truck },
    { id: 'purchasing', label: 'Achats & Commandes', icon: ShoppingCart },
    { id: 'staff', label: 'Personnel & Extras', icon: UserCheck },
    { id: 'expenses', label: 'Registre des Dépenses', icon: Receipt },
    { id: 'accounting', label: 'Comptabilité Générale', icon: BookOpen },
    { id: 'reports', label: 'Rapports & Décisions', icon: BarChart3 },
    { id: 'settings', label: 'Paramètres & Sécurité', icon: Settings },
  ];

  const handleRoleChange = (role: UserRole) => {
    const names: Record<UserRole, string> = {
      owner: 'Chef Afah (Fondatrice & Direction)',
      manager: 'Boris Tientcheu (Directeur Adjoint)',
      accountant: 'M. Jean-Paul Ngassa (Comptable)',
      procurement: 'M. Cédric Manga (Achats & Logistique)',
      event_manager: 'Mme Jessica Bella (Cheffe de Projet)',
      kitchen_manager: 'Chef Boris (Chef de Cuisine)',
      staff: 'Sylvie Mballa (Service en Salle)',
    };
    setCurrentUser((prev) => ({ ...prev, role, name: names[role] }));
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0d0b0a] text-[#f5f1eb] font-sans antialiased">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-68 flex-col border-r border-[#2b2420] bg-[#14110f] shadow-xl">
        {/* Brand Header */}
        <div className="flex items-center gap-3 border-b border-[#2b2420] px-5 py-4">
          <img src={royalLogo} alt="Royal Flavor" className="h-10 w-auto rounded-full bg-white p-0.5 shadow" />
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-sm font-bold tracking-wide text-[#c99b35] truncate">
              Royal Flavor by AFA
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-[#a89b8d]">
              Backoffice Entreprise
            </p>
          </div>
        </div>

        {/* Financial Health Mini Bar */}
        <button
          type="button"
          onClick={() => setActiveTab('owner_performance')}
          className={`flex items-center justify-between border-b px-4 py-2 text-xs transition-colors ${
            metrics.healthStatus === 'green'
              ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
              : metrics.healthStatus === 'orange'
              ? 'border-amber-500/20 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
              : 'border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20'
          }`}
          title="Cliquez pour ouvrir le centre de pilotage direction"
        >
          <div className="flex items-center gap-2">
            <span
              className={`size-2.5 rounded-full animate-pulse ${
                metrics.healthStatus === 'green'
                  ? 'bg-emerald-400'
                  : metrics.healthStatus === 'orange'
                  ? 'bg-amber-400'
                  : 'bg-red-400'
              }`}
            />
            <span className="font-semibold uppercase tracking-wider text-[10px]">
              Santé financière : {metrics.healthStatus.toUpperCase()}
            </span>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#c99b35]">
            {metrics.profitMarginPct}% mrg
          </span>
        </button>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#c99b35] to-[#8e6816] text-[#090706] font-bold shadow-md'
                    : item.highlight
                    ? 'text-[#c99b35] bg-[#c99b35]/10 hover:bg-[#c99b35]/20'
                    : 'text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`size-4 shrink-0 ${active ? 'text-[#090706]' : item.highlight ? 'text-[#c99b35]' : 'text-[#a89b8d]'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="shrink-0 rounded-full bg-red-500/80 px-1.5 py-0.2 font-mono text-[10px] text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Card & Exit */}
        <div className="border-t border-[#2b2420] p-3 bg-[#0d0b0a]">
          <div className="flex items-center justify-between rounded-lg bg-[#1a1513] p-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-[#c99b35]/20 px-1.5 py-0.2 text-[9px] font-bold uppercase text-[#c99b35]">
                  {currentUser.role}
                </span>
                <span className="text-[10px] text-[#a89b8d] truncate">{currentUser.phone}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="ml-2 rounded p-1.5 text-[#a89b8d] hover:bg-red-500/20 hover:text-red-400 transition-colors"
              title="Retour au site public"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Topbar */}
        <header className="flex h-14 items-center justify-between border-b border-[#2b2420] bg-[#14110f] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-lg p-2 text-[#d6c7b2] hover:bg-[#2b2420]"
              aria-label="Ouvrir menu"
            >
              <Menu className="size-5" />
            </button>

            {/* Current Active Title */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#a89b8d] hidden sm:inline">Backoffice /</span>
              <h2 className="font-serif text-sm sm:text-base font-bold text-white">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Administration'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Role Switcher Demo Control */}
            <div className="relative hidden md:flex items-center gap-1 text-xs bg-[#1a1513] border border-[#2b2420] rounded-lg px-2.5 py-1">
              <span className="text-[10px] uppercase text-[#a89b8d]">Rôle :</span>
              <select
                value={currentUser.role}
                onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                className="bg-transparent text-xs font-semibold text-[#c99b35] focus:outline-none cursor-pointer"
              >
                <option value="owner" className="bg-[#14110f] text-white">Owner (Chef Afah)</option>
                <option value="manager" className="bg-[#14110f] text-white">Directeur Général</option>
                <option value="accountant" className="bg-[#14110f] text-white">Comptable</option>
                <option value="procurement" className="bg-[#14110f] text-white">Responsable Achats</option>
                <option value="kitchen_manager" className="bg-[#14110f] text-white">Chef de Cuisine</option>
                <option value="event_manager" className="bg-[#14110f] text-white">Chef de Projet</option>
              </select>
            </div>

            {/* Quick Actions Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setQuickActionOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-3 py-1.5 text-xs font-bold text-[#090706] shadow hover:brightness-110 transition-all"
              >
                <Plus className="size-3.5" />
                <span className="hidden sm:inline">Nouveau</span>
                <ChevronDown className="size-3" />
              </button>

              {quickActionOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-[#2b2420] bg-[#1a1513] p-1.5 shadow-2xl z-50 text-xs"
                  onClick={() => setQuickActionOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab('customers')}
                    className="w-full text-left rounded-lg px-3 py-2 text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white"
                  >
                    + Enregistrer un Client
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="w-full text-left rounded-lg px-3 py-2 text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white"
                  >
                    + Créer un Projet Traiteur
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quotations_invoices')}
                    className="w-full text-left rounded-lg px-3 py-2 text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white"
                  >
                    + Rédiger un Devis
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('expenses')}
                    className="w-full text-left rounded-lg px-3 py-2 text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white"
                  >
                    + Enregistrer une Dépense
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('purchasing')}
                    className="w-full text-left rounded-lg px-3 py-2 text-[#d6c7b2] hover:bg-[#2b2420] hover:text-white"
                  >
                    + Émettre un Bon de Commande
                  </button>
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen((prev) => !prev)}
                className="relative rounded-lg p-2 text-[#d6c7b2] hover:bg-[#2b2420] transition-colors"
                aria-label="Alertes"
              >
                <Bell className="size-4" />
                {totalAlertsCount > 0 && (
                  <span className="absolute top-1 right-1 flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-red-500" />
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#2b2420] bg-[#1a1513] p-3 shadow-2xl z-50 text-xs">
                  <div className="flex items-center justify-between border-b border-[#2b2420] pb-2 mb-2">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <AlertCircle className="size-4 text-[#c99b35]" />
                      Alertes Opérationnelles ({totalAlertsCount})
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-[#a89b8d] hover:text-white"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-2">
                    {lowStockItems.length > 0 && (
                      <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-2.5">
                        <p className="font-bold text-amber-300 flex items-center gap-1">
                          <AlertTriangle className="size-3.5" /> Stocks bas ({lowStockItems.length})
                        </p>
                        <ul className="mt-1 space-y-1 text-[11px] text-[#d6c7b2]">
                          {lowStockItems.map((item) => (
                            <li key={item.id} className="flex justify-between">
                              <span>{item.name}</span>
                              <strong className="text-red-400">{item.currentStock} {item.unit}</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {overdueInvoices.length > 0 && (
                      <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-2.5">
                        <p className="font-bold text-red-300 flex items-center gap-1">
                          <AlertTriangle className="size-3.5" /> Factures en souffrance ({overdueInvoices.length})
                        </p>
                        <ul className="mt-1 space-y-1 text-[11px] text-[#d6c7b2]">
                          {overdueInvoices.map((inv) => (
                            <li key={inv.id} className="flex justify-between">
                              <span>{inv.reference} ({inv.customerName})</span>
                              <strong className="text-red-300">{inv.balanceDue.toLocaleString()} FCFA</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {totalAlertsCount === 0 && (
                      <div className="py-6 text-center text-[#a89b8d]">
                        <CheckCircle2 className="size-8 mx-auto text-emerald-400 mb-1" />
                        Toutes les alertes sont sous contrôle !
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Back to Public Website */}
            <button
              type="button"
              onClick={onExitAdmin}
              className="flex items-center gap-1 rounded-lg border border-[#2b2420] bg-[#1a1513] px-2.5 py-1.5 text-xs text-[#d6c7b2] hover:border-[#c99b35] hover:text-[#c99b35] transition-all"
            >
              <ArrowLeft className="size-3.5" />
              <span className="hidden sm:inline">Site Public</span>
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#090706]">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] flex flex-col bg-[#14110f] border-r border-[#2b2420] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2b2420] p-4">
              <div className="flex items-center gap-2">
                <img src={royalLogo} alt="" className="h-8 w-auto rounded-full bg-white p-0.5" />
                <span className="font-serif text-sm font-bold text-[#c99b35]">Royal Flavor</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded p-1 text-[#a89b8d] hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium ${
                      active
                        ? 'bg-[#c99b35] text-[#090706] font-bold'
                        : item.highlight
                        ? 'text-[#c99b35] bg-[#c99b35]/10'
                        : 'text-[#d6c7b2] hover:bg-[#2b2420]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="p-3 border-t border-[#2b2420]">
              <button
                type="button"
                onClick={onExitAdmin}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#2b2420] py-2 text-xs font-semibold text-white hover:bg-red-900/50"
              >
                <ArrowLeft className="size-4" />
                Retour au site vitrine
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating System Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-xl animate-fade-in max-w-md ${
            toast.type === 'error'
              ? 'border-red-500/50 bg-red-950/95 text-red-200'
              : toast.type === 'info'
              ? 'border-blue-500/50 bg-blue-950/95 text-blue-200'
              : 'border-[#c99b35]/60 bg-[#1a1513]/95 text-white'
          }`}
        >
          <span className="text-base shrink-0">
            {toast.type === 'error' ? '❌' : toast.type === 'info' ? 'ℹ️' : '✅'}
          </span>
          <p className="text-xs font-medium leading-relaxed flex-1">{toast.message}</p>
          <button
            type="button"
            onClick={dismissToast}
            className="text-[#a89b8d] hover:text-white p-1 shrink-0"
            aria-label="Fermer notification"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
};
