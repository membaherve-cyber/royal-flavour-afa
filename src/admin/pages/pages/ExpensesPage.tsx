import React, { useState } from 'react';
import {
  Receipt,
  Plus,
  Search,
  X,
  Download,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { ExpenseCategory, PaymentMethod } from '../types';

export const ExpensesPage: React.FC = () => {
  const { expenses, projects, addExpense } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Expense Form
  const [category, setCategory] = useState<ExpenseCategory>('food_purchases');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState(50000);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [recipient, setRecipient] = useState('');
  const [projectId, setProjectId] = useState('');
  const [isDirectCost, setIsDirectCost] = useState(true);
  const [receiptNumber, setReceiptNumber] = useState('');

  const filtered = expenses.filter((e) => {
    const matchesSearch =
      e.description.toLowerCase().includes(search.toLowerCase()) ||
      e.recipient.toLowerCase().includes(search.toLowerCase()) ||
      e.reference.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || e.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const totalFiltered = filtered.reduce((acc, e) => acc + e.amount, 0);

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || amount <= 0 || !recipient) return;

    const selectedPrj = projects.find((p) => p.id === projectId);

    addExpense({
      date: new Date().toISOString().substring(0, 10),
      category,
      description,
      amount,
      paymentMethod,
      recipient,
      projectId: selectedPrj?.id,
      projectName: selectedPrj?.name,
      isDirectProjectCost: isDirectCost && !!selectedPrj,
      receiptNumber: receiptNumber || undefined,
      approvedBy: 'Chef Afah',
      status: 'approved',
    });

    setDescription('');
    setAmount(50000);
    setRecipient('');
    setReceiptNumber('');
    setShowAddModal(false);
  };

  const handleExportCSV = () => {
    const headers = 'Référence,Date,Catégorie,Description,Bénéficiaire,Montant (FCFA),Mode,Projet,Direct\n';
    const rows = filtered
      .map(
        (e) =>
          `"${e.reference}","${e.date}","${e.category}","${e.description}","${e.recipient}",${e.amount},"${e.paymentMethod}","${e.projectName || ''}","${e.isDirectProjectCost ? 'Oui' : 'Non'}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `depenses_royal_flavors_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Receipt className="size-6 text-[#c99b35]" />
            <span>Registre des Dépenses & Frais Généraux ({expenses.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Ventilation analytique : distinction stricte entre coûts directs projets (matières, extras) et charges fixes d’exploitation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs"
          >
            <Download className="size-4" />
            <span>Exporter CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
          >
            <Plus className="size-4" />
            <span>Enregistrer Dépense</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] font-bold uppercase">Total Dépenses Filtrées</span>
          <p className="mt-1 font-serif text-2xl font-bold text-[#0f172a]">{totalFiltered.toLocaleString()} FCFA</p>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] font-bold uppercase">Coûts Directs Projets</span>
          <p className="mt-1 font-serif text-2xl font-bold text-[#8e6816]">
            {filtered.filter((e) => e.isDirectProjectCost).reduce((a, b) => a + b.amount, 0).toLocaleString()} FCFA
          </p>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] font-bold uppercase">Charges Fixes d'Exploitation</span>
          <p className="mt-1 font-serif text-2xl font-bold text-blue-700">
            {filtered.filter((e) => !e.isDirectProjectCost).reduce((a, b) => a + b.amount, 0).toLocaleString()} FCFA
          </p>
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
            placeholder="Rechercher par référence, bénéficiaire, libellé..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs text-[#0f172a] placeholder-[#94a3b8] focus:border-[#c99b35] focus:outline-none focus:bg-white"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Toutes les catégories de dépense</option>
          <option value="food_purchases">Achats Denrées Alimentaires</option>
          <option value="beverages">Boissons & Vins</option>
          <option value="project_labour">Personnel Extra Événement</option>
          <option value="transport_fuel">Transport & Carburant</option>
          <option value="equipment_rental">Location Matériel</option>
          <option value="utilities_water_elec">Eau & Électricité (Eneo/Camwater)</option>
          <option value="maintenance">Maintenance Laboratoire</option>
          <option value="marketing_telecom">Télécom & Marketing</option>
        </select>
      </div>

      {/* Expenses Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
        <table className="w-full text-left text-xs text-[#334155]">
          <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
            <tr>
              <th className="py-3.5 px-4">Réf & Date</th>
              <th className="py-3.5 px-4">Catégorie</th>
              <th className="py-3.5 px-4">Description & Justificatif</th>
              <th className="py-3.5 px-4">Bénéficiaire</th>
              <th className="py-3.5 px-4">Projet Affecté</th>
              <th className="py-3.5 px-4">Règlement</th>
              <th className="py-3.5 px-4 text-right">Montant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {filtered.map((e) => (
              <tr key={e.id} className="hover:bg-[#f8fafc] transition-colors">
                <td className="py-3.5 px-4">
                  <p className="font-mono text-xs font-bold text-[#8e6816]">{e.reference}</p>
                  <p className="text-[10px] text-[#64748b]">{e.date}</p>
                </td>
                <td className="py-3.5 px-4">
                  <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[10px] font-semibold text-[#334155]">
                    {e.category}
                  </span>
                  <span
                    className={`block text-[9px] mt-0.5 font-bold ${
                      e.isDirectProjectCost ? 'text-amber-700' : 'text-[#64748b]'
                    }`}
                  >
                    {e.isDirectProjectCost ? 'Direct Projet' : 'Charge Fixe'}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <p className="font-bold text-[#0f172a]">{e.description}</p>
                  {e.receiptNumber && (
                    <span className="text-[10px] text-[#64748b]">Reçu : {e.receiptNumber}</span>
                  )}
                </td>
                <td className="py-3.5 px-4 font-semibold text-[#0f172a]">{e.recipient}</td>
                <td className="py-3.5 px-4 text-[11px] text-[#334155]">
                  {e.projectName ? (
                    <span className="text-[#8e6816] font-bold">{e.projectName}</span>
                  ) : (
                    <span className="text-[#94a3b8]">— (Frais généraux)</span>
                  )}
                </td>
                <td className="py-3.5 px-4 uppercase text-[10px] font-mono text-[#64748b]">
                  {e.paymentMethod}
                </td>
                <td className="py-3.5 px-4 text-right font-serif text-sm font-bold text-red-600">
                  -{e.amount.toLocaleString()} FCFA
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Enregistrer une Dépense d’Exploitation</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExpense} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Catégorie *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="food_purchases">Achats Denrées Alimentaires</option>
                    <option value="beverages">Boissons & Champagnes</option>
                    <option value="project_labour">Personnel Extra Événement</option>
                    <option value="transport_fuel">Carburant & Transport</option>
                    <option value="equipment_rental">Location Matériel de Réception</option>
                    <option value="decoration">Frais Décoration & Fleurs</option>
                    <option value="utilities_water_elec">Eau & Électricité (Eneo/Camwater)</option>
                    <option value="maintenance">Maintenance Froid & Cuisine</option>
                    <option value="marketing_telecom">Télécom, Internet, Publicité</option>
                    <option value="miscellaneous">Divers & Imprévus</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Montant (FCFA) *</label>
                  <input
                    type="number"
                    step={500}
                    required
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-[#0f172a] font-serif font-bold text-sm focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Description / Motif de la dépense *</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Achat 50kg Ndolé + arachides marché Sandaga"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Bénéficiaire / Fournisseur *</label>
                  <input
                    type="text"
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Ex: Marché Sandaga / TotalEnergies"
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Mode de Règlement</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="cash">Espèces (Caisse Centrale 571000)</option>
                    <option value="mtn_momo">MTN Mobile Money (572100)</option>
                    <option value="orange_money">Orange Money (572200)</option>
                    <option value="bank_transfer">Virement BICEC (521000)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Affecter à un Projet Traiteur (Optionnel)</label>
                <select
                  value={projectId}
                  onChange={(e) => {
                    setProjectId(e.target.value);
                    if (e.target.value) setIsDirectCost(true);
                  }}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                >
                  <option value="">-- Non rattaché (Frais Généraux d'Exploitation) --</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.reference} — {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">N° de Reçu / Facture justificative</label>
                <input
                  type="text"
                  value={receiptNumber}
                  onChange={(e) => setReceiptNumber(e.target.value)}
                  placeholder="Ex: REC-8841 / FACT-2026-09"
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
                  Enregistrer & Comptabiliser
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
