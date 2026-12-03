import React, { useState } from 'react';
import {
  Calendar,
  Search,
  Plus,
  X,
  FileText,
  Printer,
  Sparkles,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { CateringProject, ProjectCategory, ProjectStatus } from '../types';

export const ProjectsPage: React.FC = () => {
  const { projects, customers, addProject, updateProject, executeE2E100GuestsSimulation } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<CateringProject | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Project Form
  const [name, setName] = useState('');
  const [customerId, setCustomerId] = useState(customers[0]?.id || '');
  const [category, setCategory] = useState<ProjectCategory>('wedding');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('Douala');
  const [guestCount, setGuestCount] = useState(100);
  const [contractAmount, setContractAmount] = useState(1500000);
  const [approvedBudget, setApprovedBudget] = useState(900000);
  const [selectedMenu, setSelectedMenu] = useState('Menu Prestige Royal Camerounais');

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.reference.toLowerCase().includes(search.toLowerCase()) ||
      p.customerName.toLowerCase().includes(search.toLowerCase()) ||
      p.eventLocation.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === customerId);
    if (!cust || !name || !eventDate) return;

    const estimatedCosts = {
      foodIngredients: Math.round(contractAmount * 0.28),
      beverages: Math.round(contractAmount * 0.08),
      labour: Math.round(contractAmount * 0.1),
      transportation: Math.round(contractAmount * 0.03),
      equipmentRental: Math.round(contractAmount * 0.05),
      decoration: Math.round(contractAmount * 0.04),
      miscellaneous: Math.round(contractAmount * 0.02),
      allocatedOverheads: Math.round(contractAmount * 0.02),
    };

    addProject({
      name,
      customerId: cust.id,
      customerName: cust.name,
      category,
      eventDate,
      eventLocation,
      guestCount,
      projectManager: 'Chef Afah',
      status: 'confirmed',
      contractAmount,
      approvedBudget,
      customerDeposit: 0,
      paymentsReceived: 0,
      estimatedCosts,
      actualCosts: {
        foodIngredients: 0,
        beverages: 0,
        labour: 0,
        transportation: 0,
        equipmentRental: 0,
        decoration: 0,
        miscellaneous: 0,
        allocatedOverheads: 0,
      },
      selectedMenu,
      servingsCount: guestCount,
      assignedStaffIds: ['stf-001'],
    });

    setName('');
    setShowAddModal(false);
  };

  const handlePrintStatement = () => {
    window.print();
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Calendar className="size-6 text-[#c99b35]" />
            <span>Gestion des Projets & Événements Traiteur ({projects.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Centre opérationnel et financier : suivi des budgets, marges nettes par événement et fiches de rentabilité.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={executeE2E100GuestsSimulation}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 shadow-2xs transition-all"
            title="Exécuter automatiquement le cycle complet de 25 étapes pour une réception de 100 invités (Section 25)"
          >
            <Sparkles className="size-4 text-emerald-600" />
            <span className="hidden sm:inline">Simuler Cycle 100 Invités (Section 25)</span>
            <span className="sm:hidden">Cycle 100 Pax</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-110"
          >
            <Plus className="size-4" />
            <span>Créer un Projet</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white border border-[#e2e8f0] p-3 rounded-2xl shadow-xs text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par référence, nom de l'événement, lieu, client..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs text-[#0f172a] placeholder-[#94a3b8] focus:border-[#c99b35] focus:outline-none focus:bg-white"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Toutes les catégories</option>
          <option value="wedding">Mariages</option>
          <option value="corporate">Entreprises & Galas</option>
          <option value="birthday">Anniversaires</option>
          <option value="business_lunch">Déjeuners d’Affaires</option>
          <option value="cocktail">Cocktails & Réceptions</option>
          <option value="private_reception">Réceptions Privées</option>
          <option value="home_catering">Traiteur à Domicile</option>
          <option value="other">Autres</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Tous les statuts</option>
          <option value="confirmed">Confirmé</option>
          <option value="in_preparation">En Préparation</option>
          <option value="in_progress">En Cours</option>
          <option value="completed">Clôturé & Terminé</option>
          <option value="cancelled">Annulé</option>
        </select>
      </div>

      {/* Projects Grid / List */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((p) => {
          const totalActual = Object.values(p.actualCosts).reduce((a, b) => a + b, 0);
          const grossContribution = p.contractAmount - totalActual;
          const profitMargin = p.contractAmount > 0 ? Math.round((grossContribution / p.contractAmount) * 100) : 0;
          const budgetPct = p.approvedBudget > 0 ? Math.round((totalActual / p.approvedBudget) * 100) : 0;
          const isOverBudget = totalActual > p.approvedBudget;
          const remainingBalance = Math.max(0, p.contractAmount - p.paymentsReceived);

          return (
            <div
              key={p.id}
              className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs transition-all hover:border-[#c99b35]/60 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Reference & Status */}
                <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#8e6816]">{p.reference}</span>
                    <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[10px] font-semibold text-[#475569]">
                      {p.category}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      p.status === 'completed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : p.status === 'in_progress'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : isOverBudget
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>

                {/* Title & Info */}
                <h3 className="font-serif text-lg font-bold text-[#0f172a]">{p.name}</h3>
                <p className="text-xs text-[#475569] mt-0.5 flex items-center gap-2">
                  <span>Client : <strong>{p.customerName}</strong></span>
                  <span>•</span>
                  <span>{p.guestCount} invités</span>
                </p>
                <p className="text-[11px] text-[#64748b] mt-1">
                  📍 {p.eventLocation} • 📅 {p.eventDate}
                </p>

                {/* Financial Summary Box */}
                <div className="mt-4 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3.5 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <span className="text-[#64748b] text-[10px] block">Contrat Client</span>
                    <strong className="text-sm font-serif text-[#0f172a]">{p.contractAmount.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-[#64748b] text-[10px] block">Dépenses Réelles</span>
                    <strong className={`text-sm font-serif ${isOverBudget ? 'text-red-600' : 'text-[#0f172a]'}`}>
                      {totalActual.toLocaleString()}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#64748b] text-[10px] block">Marge Nette</span>
                    <strong className="text-sm font-serif text-emerald-600">{profitMargin}%</strong>
                  </div>
                </div>

                {/* Budget Progress Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] text-[#64748b] mb-1">
                    <span>Consommation budget ({budgetPct}%)</span>
                    <span>Plafond : {p.approvedBudget.toLocaleString()} FCFA</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#e2e8f0] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isOverBudget ? 'bg-red-500' : budgetPct > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${Math.min(100, budgetPct)}%` }}
                    />
                  </div>
                </div>

                {remainingBalance > 0 && (
                  <p className="mt-2 text-[11px] text-amber-700 font-semibold">
                    ⏳ Solde client restant à percevoir : {remainingBalance.toLocaleString()} FCFA
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-[#f1f5f9] flex items-center justify-between">
                <span className="text-[11px] text-[#64748b]">Responsable : {p.projectManager}</span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(p)}
                  className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs transition-all"
                >
                  <FileText className="size-3.5 text-[#c99b35]" />
                  <span>Fiche Financière Complète</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Financial Statement Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSelectedProject(null)} />
          <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-[#161311] p-8 shadow-2xl border border-[#e2e8f0] space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-[#8e6816] uppercase">
                  {selectedProject.reference} • Fiche Financière & Bilan d’Exploitation
                </span>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#0f172a]">
                  {selectedProject.name}
                </h3>
                <p className="text-xs text-[#64748b]">
                  Client : {selectedProject.customerName} • {selectedProject.guestCount} personnes • {selectedProject.eventDate} ({selectedProject.eventLocation})
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintStatement}
                  className="rounded-xl border border-[#cbd5e1] bg-white p-2 text-[#475569] hover:text-[#0f172a] hover:border-[#94a3b8]"
                  title="Imprimer / Exporter PDF"
                >
                  <Printer className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl p-2 text-[#94a3b8] hover:text-[#0f172a]"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Financial Statement Breakdown Table */}
            <div className="rounded-2xl border border-[#e2e8f0] bg-white overflow-hidden text-xs">
              <div className="bg-[#f8fafc] px-4 py-3 font-serif font-bold text-[#0f172a] flex justify-between items-center border-b border-[#e2e8f0]">
                <span>Postes de Dépenses & Recettes (FCFA)</span>
                <span className="text-[#8e6816] text-[11px] font-mono">Devise : XAF</span>
              </div>

              <table className="w-full text-left">
                <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] text-[#64748b] font-semibold">
                  <tr>
                    <th className="py-2.5 px-4">Ligne Budgétaire</th>
                    <th className="py-2.5 px-4 text-right">Coût Estimé</th>
                    <th className="py-2.5 px-4 text-right">Dépenses Réelles</th>
                    <th className="py-2.5 px-4 text-right">Écart</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-[#334155]">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">1. Ingrédients alimentaires & denrées</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.foodIngredients.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.foodIngredients.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.foodIngredients - selectedProject.estimatedCosts.foodIngredients).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">2. Boissons & Vins d’honneur</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.beverages.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.beverages.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.beverages - selectedProject.estimatedCosts.beverages).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">3. Brigade de cuisine & service (Extras)</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.labour.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.labour.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.labour - selectedProject.estimatedCosts.labour).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">4. Transport, logistique & carburant</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.transportation.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.transportation.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.transportation - selectedProject.estimatedCosts.transportation).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">5. Location vaisselle, tables & matériel</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.equipmentRental.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.equipmentRental.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.equipmentRental - selectedProject.estimatedCosts.equipmentRental).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">6. Décoration florale & nappage banquet</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.decoration.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.decoration.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.decoration - selectedProject.estimatedCosts.decoration).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#0f172a]">7. Frais divers & imprévus</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.estimatedCosts.miscellaneous.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right">{selectedProject.actualCosts.miscellaneous.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {(selectedProject.actualCosts.miscellaneous - selectedProject.estimatedCosts.miscellaneous).toLocaleString()}
                    </td>
                  </tr>

                  {/* Summary Totals */}
                  <tr className="bg-[#f8fafc] font-bold text-[#0f172a] border-t-2 border-[#cbd5e1]">
                    <td className="py-3 px-4">TOTAL DÉPENSES ENGAGÉES</td>
                    <td className="py-3 px-4 text-right">
                      {Object.values(selectedProject.estimatedCosts).reduce((a, b) => a + b, 0).toLocaleString()} FCFA
                    </td>
                    <td className="py-3 px-4 text-right text-red-600">
                      {Object.values(selectedProject.actualCosts).reduce((a, b) => a + b, 0).toLocaleString()} FCFA
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {(
                        Object.values(selectedProject.actualCosts).reduce((a, b) => a + b, 0) -
                        Object.values(selectedProject.estimatedCosts).reduce((a, b) => a + b, 0)
                      ).toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Performance KPI Cards */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                <span className="text-[#64748b] block text-[11px]">Contrat Client Facturé</span>
                <p className="mt-1 font-serif text-lg font-bold text-[#0f172a]">
                  {selectedProject.contractAmount.toLocaleString()} FCFA
                </p>
              </div>

              <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                <span className="text-[#64748b] block text-[11px]">Contribution Brute (Bénéfice)</span>
                <p className="mt-1 font-serif text-lg font-bold text-emerald-600">
                  {(
                    selectedProject.contractAmount -
                    Object.values(selectedProject.actualCosts).reduce((a, b) => a + b, 0)
                  ).toLocaleString()} FCFA
                </p>
              </div>

              <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                <span className="text-[#64748b] block text-[11px]">Taux de Marge Réalisé</span>
                <p className="mt-1 font-serif text-lg font-bold text-[#8e6816]">
                  {Math.round(
                    ((selectedProject.contractAmount -
                      Object.values(selectedProject.actualCosts).reduce((a, b) => a + b, 0)) /
                      selectedProject.contractAmount) *
                      100
                  )}%
                </p>
              </div>
            </div>

            {/* Status change controls */}
            <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#64748b] font-medium">Changer statut :</span>
                <select
                  value={selectedProject.status}
                  onChange={(e) => updateProject(selectedProject.id, { status: e.target.value as ProjectStatus })}
                  className="rounded-xl border border-[#cbd5e1] px-3 py-1.5 text-[#0f172a] focus:border-[#c99b35]"
                >
                  <option value="confirmed">Confirmé</option>
                  <option value="in_preparation">En Préparation</option>
                  <option value="in_progress">En Cours d’exécution</option>
                  <option value="completed">Clôturé & Terminé</option>
                  <option value="cancelled">Annulé</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl bg-[#0f172a] px-5 py-2 font-bold text-white hover:bg-black"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Nouveau Projet Traiteur</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Nom de l'événement *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Mariage Royal M. & Mme X — 200 invités"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Client associé *</label>
                  <select
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Catégorie</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="wedding">Mariage</option>
                    <option value="corporate">Entreprise / Gala</option>
                    <option value="birthday">Anniversaire</option>
                    <option value="business_lunch">Déjeuner d’Affaires</option>
                    <option value="cocktail">Cocktail Réception</option>
                    <option value="private_reception">Réception Privée</option>
                    <option value="home_catering">Traiteur Domicile</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Date prévue *</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Nombre d'invités *</label>
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Lieu / Salle</label>
                  <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Douala / Yaoundé..."
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Montant Contrat Client (FCFA) *</label>
                  <input
                    type="number"
                    step={10000}
                    value={contractAmount}
                    onChange={(e) => setContractAmount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Budget Dépenses Approuvé (FCFA) *</label>
                  <input
                    type="number"
                    step={10000}
                    value={approvedBudget}
                    onChange={(e) => setApprovedBudget(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Menu & Formule retenus</label>
                <textarea
                  rows={2}
                  value={selectedMenu}
                  onChange={(e) => setSelectedMenu(e.target.value)}
                  placeholder="Détails du menu sélectionné..."
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white shadow-xs hover:brightness-110"
                >
                  Créer Projet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
