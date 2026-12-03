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
  Globe,
  Image,
  Inbox,
} from 'lucide-react';
import { useAdmin } from './AdminContext';
import { UserRole } from './types';
import royalLogo from '../assets/royal-flavors-logo.png';

interface AdminLayoutProps {
  onExitAdmin: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onExitAdmin, children }) => {
  const {
    activeTab,
    setActiveTab,
    metrics,
    currentUser,
    setCurrentUser,
    inventory,
    invoices,
    projects,
    toast,
    dismissToast,
    notify,
  } = useAdmin();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [quickActionOpen, setQuickActionOpen] = useState(false);

  // Compute live alerts
  const lowStockItems = inventory.filter((i) => i.currentStock <= i.minimumStock);
  const overdueInvoices = invoices.filter(
    (inv) => inv.status === 'overdue' || (inv.status === 'partially_paid' && new Date(inv.dueDate) < new Date())
  );
  const budgetAlertProjects = projects.filter((p) => {
    const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
    return totalActual > p.approvedBudget && p.status !== 'completed' && p.status !== 'cancelled';
  });

  const totalAlertsCount = lowStockItems.length + overdueInvoices.length + budgetAlertProjects.length;

  interface NavItem {
    id: string;
    label: string;
    icon: any;
    highlight?: boolean;
    badge?: number;
  }

  const NAV_SECTIONS: Array<{ group: string; items: NavItem[] }> = [
    {
      group: 'Vue Générale',
      items: [
        { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
        { id: 'owner_performance', label: 'My Business Performance', icon: TrendingUp, highlight: true },
      ],
    },
    {
      group: 'Ventes & Clients',
      items: [
        { id: 'customers', label: 'Fichier Clients & CRM', icon: Users },
        { id: 'enquiries', label: 'Demandes & Messages', icon: Inbox },
        { id: 'quotations_invoices', label: 'Devis & Factures', icon: FileText },
      ],
    },
    {
      group: 'Événements & Cuisine',
      items: [
        { id: 'projects', label: 'Projets & Événements', icon: Calendar },
        { id: 'operations', label: 'Planning & Production', icon: Utensils },
        { id: 'recipes', label: 'Fiches Recettes & Coûts', icon: Utensils },
      ],
    },
    {
      group: 'Stocks & Fournisseurs',
      items: [
        { id: 'inventory', label: 'Stocks & Inventaire', icon: Package, badge: lowStockItems.length },
        { id: 'suppliers', label: 'Fournisseurs & Prix', icon: Truck },
        { id: 'purchasing', label: 'Achats & Commandes', icon: ShoppingCart },
      ],
    },
    {
      group: 'Finances & RH',
      items: [
        { id: 'expenses', label: 'Registre des Dépenses', icon: Receipt },
        { id: 'accounting', label: 'Comptabilité Générale', icon: BookOpen },
        { id: 'reports', label: 'Rapports & Décisions', icon: BarChart3 },
        { id: 'staff', label: 'Personnel & Extras', icon: UserCheck },
      ],
    },
    {
      group: 'Site Public & Contenu',
      items: [
        { id: 'website_cms', label: 'Gestion du Site (CMS)', icon: Globe },
        { id: 'media_library', label: 'Médiathèque (Photos/Vidéos)', icon: Image },
        { id: 'settings', label: 'Paramètres & Sécurité', icon: Settings },
      ],
    },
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
      content_manager: 'Responsable Contenu & Médias',
    };
    setCurrentUser((prev) => ({ ...prev, role, name: names[role] }));
    notify(`Rôle actif : ${names[role]}`, 'info');
  };

  const handleLogout = () => {
    setCurrentUser((prev) => ({ ...prev, isAuthenticated: false }));
    notify('Déconnexion effectuée avec succès.', 'info');
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f8fafc] text-[#0f172a] font-sans antialiased">
      {/* Sidebar Desktop - Clean White SaaS Layout with Gold Accents */}
      <aside className="hidden lg:flex w-68 flex-col border-r border-[#e2e8f0] bg-white shadow-xs">
        {/* Brand Header */}
        <div className="flex items-center gap-3 border-b border-[#f1f5f9] px-5 py-4 bg-white">
          <img src={royalLogo} alt="Royal Flavor" className="h-10 w-auto rounded-full p-0.5 shadow-xs" />
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-sm font-bold tracking-wide text-[#14110f] truncate">
              Royal Flavor by AFA
            </h1>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#c99b35]">
              Backoffice Entreprise
            </p>
          </div>
        </div>

        {/* Financial Health Mini Bar */}
        <button
          type="button"
          onClick={() => setActiveTab('owner_performance')}
          className={`flex items-center justify-between border-b px-4 py-2.5 text-xs transition-colors ${
            metrics.healthStatus === 'green'
              ? 'border-emerald-100 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : metrics.healthStatus === 'orange'
              ? 'border-amber-100 bg-amber-50 text-amber-800 hover:bg-amber-100'
              : 'border-red-100 bg-red-50 text-red-800 hover:bg-red-100'
          }`}
          title="Cliquez pour ouvrir le centre de pilotage direction"
        >
          <div className="flex items-center gap-2">
            <span
              className={`size-2.5 rounded-full ${
                metrics.healthStatus === 'green'
                  ? 'bg-emerald-500'
                  : metrics.healthStatus === 'orange'
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }`}
            />
            <span className="font-bold uppercase tracking-wider text-[10px]">
              Santé : {metrics.healthStatus.toUpperCase()}
            </span>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#8e6816]">
            {metrics.profitMarginPct}% marge
          </span>
        </button>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4 no-scrollbar">
          {NAV_SECTIONS.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">
                {sec.group}
              </span>
              <div className="space-y-0.5">
                {sec.items.map((item) => {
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
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#c99b35] text-white shadow-xs font-bold'
                          : item.highlight
                          ? 'text-[#8e6816] bg-[#fbf3df]/60 hover:bg-[#fbf3df]'
                          : 'text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`size-4 shrink-0 ${
                            active ? 'text-white' : item.highlight ? 'text-[#c99b35]' : 'text-[#64748b]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="shrink-0 rounded-full bg-red-500 px-1.5 py-0.2 font-mono text-[10px] text-white">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Card & Logout */}
        <div className="border-t border-[#f1f5f9] p-3 bg-white">
          <div className="flex items-center justify-between rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0f172a] truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="rounded bg-[#fbf3df] border border-[#c99b35]/30 px-1.5 py-0.2 text-[9px] font-bold uppercase text-[#8e6816]">
                  {currentUser.role}
                </span>
                <span className="text-[10px] text-[#64748b] truncate">{currentUser.phone}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="ml-2 rounded-lg p-1.5 text-[#64748b] hover:bg-red-50 hover:text-red-600 transition-colors"
              title="Déconnexion sécurisée"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Clean White Topbar */}
        <header className="flex h-15 items-center justify-between border-b border-[#e2e8f0] bg-white px-4 sm:px-6 shadow-2xs">
          <div className="flex items-center gap-3">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-lg p-2 text-[#475569] hover:bg-[#f1f5f9]"
              aria-label="Ouvrir menu"
            >
              <Menu className="size-5" />
            </button>

            {/* Current Active Title */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#94a3b8] hidden sm:inline font-medium">Backoffice /</span>
              <h2 className="font-serif text-sm sm:text-base font-bold text-[#0f172a]">
                {NAV_SECTIONS.flatMap((s) => s.items).find((n) => n.id === activeTab)?.label || 'Administration'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Role Switcher Demo Control */}
            <div className="relative hidden md:flex items-center gap-1.5 text-xs bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-3 py-1.5 shadow-2xs">
              <span className="text-[10px] uppercase font-bold text-[#64748b]">Rôle actif :</span>
              <select
                value={currentUser.role}
                onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                className="bg-transparent text-xs font-bold text-[#8e6816] focus:outline-none cursor-pointer"
              >
                <option value="owner">Chef Afah (Owner / DG)</option>
                <option value="manager">Directeur d'Exploitation</option>
                <option value="accountant">Comptable (Finance)</option>
                <option value="procurement">Responsable Achats</option>
                <option value="kitchen_manager">Chef de Cuisine</option>
                <option value="event_manager">Chef de Projets</option>
                <option value="content_manager">Gestionnaire Site & Médias</option>
              </select>
            </div>

            {/* Quick Actions Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setQuickActionOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:brightness-110 transition-all"
              >
                <Plus className="size-3.5" />
                <span className="hidden sm:inline">Créer</span>
                <ChevronDown className="size-3" />
              </button>

              {quickActionOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#e2e8f0] bg-white p-1.5 shadow-xl z-50 text-xs"
                  onClick={() => setQuickActionOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab('customers')}
                    className="w-full text-left rounded-xl px-3 py-2 text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a] font-medium"
                  >
                    + Enregistrer un Client
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="w-full text-left rounded-xl px-3 py-2 text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a] font-medium"
                  >
                    + Créer un Projet Traiteur
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quotations_invoices')}
                    className="w-full text-left rounded-xl px-3 py-2 text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a] font-medium"
                  >
                    + Rédiger un Devis
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('expenses')}
                    className="w-full text-left rounded-xl px-3 py-2 text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a] font-medium"
                  >
                    + Enregistrer une Dépense
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('purchasing')}
                    className="w-full text-left rounded-xl px-3 py-2 text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a] font-medium"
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
                className="relative rounded-xl border border-[#e2e8f0] bg-white p-2 text-[#64748b] hover:bg-[#f8fafc] hover:text-[#0f172a] transition-colors"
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
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-2xl z-50 text-xs">
                  <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5 mb-2.5">
                    <span className="font-bold text-[#0f172a] flex items-center gap-1.5">
                      <AlertCircle className="size-4 text-[#c99b35]" />
                      Alertes Opérationnelles ({totalAlertsCount})
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-[#94a3b8] hover:text-[#0f172a]"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-2">
                    {lowStockItems.length > 0 && (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
                        <p className="font-bold text-amber-800 flex items-center gap-1">
                          <AlertTriangle className="size-3.5" /> Stocks bas ({lowStockItems.length})
                        </p>
                        <ul className="mt-1 space-y-1 text-[11px] text-[#475569]">
                          {lowStockItems.map((item) => (
                            <li key={item.id} className="flex justify-between">
                              <span>{item.name}</span>
                              <strong className="text-red-600 font-mono">{item.currentStock} {item.unit}</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {overdueInvoices.length > 0 && (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-2.5">
                        <p className="font-bold text-red-800 flex items-center gap-1">
                          <AlertTriangle className="size-3.5" /> Factures en souffrance ({overdueInvoices.length})
                        </p>
                        <ul className="mt-1 space-y-1 text-[11px] text-[#475569]">
                          {overdueInvoices.map((inv) => (
                            <li key={inv.id} className="flex justify-between">
                              <span>{inv.reference} ({inv.customerName})</span>
                              <strong className="text-red-600 font-mono">{inv.balanceDue.toLocaleString()} FCFA</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {totalAlertsCount === 0 && (
                      <div className="py-6 text-center text-[#64748b]">
                        <CheckCircle2 className="size-8 mx-auto text-emerald-500 mb-1" />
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
              className="flex items-center gap-1.5 rounded-xl border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#c99b35] hover:text-[#0f172a] shadow-2xs transition-all"
            >
              <ArrowLeft className="size-3.5 text-[#64748b]" />
              <span className="hidden sm:inline">Site Public</span>
            </button>
          </div>
        </header>

        {/* Dynamic Page Content with Light SaaS Surface */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#f8fafc]">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] flex flex-col bg-white border-r border-[#e2e8f0] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] p-4">
              <div className="flex items-center gap-2">
                <img src={royalLogo} alt="" className="h-8 w-auto rounded-full p-0.5" />
                <span className="font-serif text-sm font-bold text-[#14110f]">Royal Flavor</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1 text-[#64748b] hover:text-[#0f172a]"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-3">
              {NAV_SECTIONS.map((sec, sIdx) => (
                <div key={sIdx} className="space-y-1">
                  <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">
                    {sec.group}
                  </span>
                  <div className="space-y-0.5">
                    {sec.items.map((item) => {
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
                          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                            active
                              ? 'bg-[#c99b35] text-white font-bold'
                              : 'text-[#475569] hover:bg-[#f8fafc]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="size-4 shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="p-3 border-t border-[#f1f5f9]">
              <button
                type="button"
                onClick={onExitAdmin}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#f1f5f9] py-2 text-xs font-semibold text-[#334155] hover:bg-[#e2e8f0]"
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
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3.5 shadow-2xl backdrop-blur-xl animate-fade-in max-w-md ${
            toast.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-900'
              : toast.type === 'info'
              ? 'border-blue-200 bg-blue-50 text-blue-900'
              : 'border-emerald-200 bg-white text-emerald-950 border-l-4 border-l-emerald-500'
          }`}
        >
          <span className="text-base shrink-0">
            {toast.type === 'error' ? '❌' : toast.type === 'info' ? 'ℹ️' : '✅'}
          </span>
          <p className="text-xs font-semibold leading-relaxed flex-1">{toast.message}</p>
          <button
            type="button"
            onClick={dismissToast}
            className="text-[#94a3b8] hover:text-[#0f172a] p-1 shrink-0"
            aria-label="Fermer notification"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
};
