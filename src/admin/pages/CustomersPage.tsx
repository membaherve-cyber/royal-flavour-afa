import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  MapPin,
  X,
  Download,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { Customer, CustomerCategory } from '../types';

export const CustomersPage: React.FC = () => {
  const { customers, projects, invoices, addCustomer } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New customer form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Douala');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState<CustomerCategory>('individual');
  const [preferences, setPreferences] = useState('');
  const [notes, setNotes] = useState('');

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    addCustomer({
      name,
      phone,
      email,
      city,
      address,
      category,
      preferences,
      notes,
    });
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setPreferences('');
    setNotes('');
    setShowAddModal(false);
  };

  const handleExportCSV = () => {
    const headers = 'ID,Nom,Téléphone,Email,Ville,Catégorie,Total Dépensé (FCFA),Solde Dû (FCFA)\n';
    const rows = filtered
      .map((c) => `"${c.id}","${c.name}","${c.phone}","${c.email}","${c.city}","${c.category}",${c.totalSpent},${c.outstandingBalance}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `clients_royal_flavors_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Users className="size-6 text-[#c99b35]" />
            <span>Fichier Clients & CRM Traiteur ({customers.length})</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Gestion centralisée des profils clients, préférences culinaires, historique des réceptions et créances.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-xl border border-[#2b2420] bg-[#1a1513] px-3 py-2 text-xs font-semibold text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
          >
            <Download className="size-4" />
            <span>Exporter CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
          >
            <Plus className="size-4" />
            <span>Nouveau Client</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-[#14110f] border border-[#2b2420] p-3 rounded-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#a89b8d]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, téléphone, ville..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#1a1513] border border-[#2b2420] text-xs text-white placeholder-[#a89b8d] focus:border-[#c99b35] focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-xs text-white focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Toutes les catégories</option>
          <option value="individual">Particuliers</option>
          <option value="corporate">Entreprises & Sociétés</option>
          <option value="event_planner">Agences & Event Planners</option>
          <option value="organization">Organisations & ONG</option>
          <option value="institution">Institutions publiques</option>
          <option value="recurring">Clients récurrents</option>
        </select>
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
        <table className="w-full text-left text-xs text-[#d6c7b2]">
          <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
            <tr>
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Catégorie</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Ville</th>
              <th className="py-3 px-4 text-center">Événements</th>
              <th className="py-3 px-4 text-right">CA Généré</th>
              <th className="py-3 px-4 text-right">Solde Dû</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2b2420]">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-[#1a1513] transition-colors">
                <td className="py-3.5 px-4">
                  <p className="font-serif text-sm font-bold text-white">{c.name}</p>
                  <p className="text-[10px] text-[#a89b8d]">Client depuis {c.createdAt}</p>
                </td>
                <td className="py-3.5 px-4">
                  <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-semibold text-[#c99b35]">
                    {c.category}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <p className="font-mono text-xs text-white">{c.phone}</p>
                  <p className="text-[11px] text-[#a89b8d]">{c.email || '—'}</p>
                </td>
                <td className="py-3.5 px-4 font-medium text-white">{c.city}</td>
                <td className="py-3.5 px-4 text-center font-bold text-white">{c.eventsCount}</td>
                <td className="py-3.5 px-4 text-right font-serif text-xs font-bold text-[#c99b35]">
                  {c.totalSpent.toLocaleString()} FCFA
                </td>
                <td className="py-3.5 px-4 text-right font-serif text-xs font-bold">
                  {c.outstandingBalance > 0 ? (
                    <span className="text-red-400">+{c.outstandingBalance.toLocaleString()} FCFA</span>
                  ) : (
                    <span className="text-emerald-400">0 FCFA</span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => setSelectedCustomer(c)}
                    className="rounded-lg bg-[#2b2420] px-2.5 py-1 text-[11px] font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706] transition-colors"
                  >
                    Détails
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customer Detail Drawer / Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedCustomer(null)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-4">
              <div>
                <span className="rounded bg-[#c99b35]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#c99b35] uppercase">
                  Profil Client CRM
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-white">{selectedCustomer.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-1.5 text-[#a89b8d] hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Contact details grid */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <span className="text-[#a89b8d] text-[11px] flex items-center gap-1.5">
                  <Phone className="size-3.5 text-[#c99b35]" /> Téléphone & WhatsApp
                </span>
                <p className="mt-1 font-mono text-sm font-bold text-white">{selectedCustomer.phone}</p>
                <a
                  href={`https://wa.me/${selectedCustomer.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-[11px] font-bold text-emerald-400 hover:underline"
                >
                  Ouvrir discussion WhatsApp →
                </a>
              </div>

              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <span className="text-[#a89b8d] text-[11px] flex items-center gap-1.5">
                  <Mail className="size-3.5 text-[#c99b35]" /> Adresse Email
                </span>
                <p className="mt-1 text-sm font-bold text-white truncate">{selectedCustomer.email || 'Non renseigné'}</p>
              </div>

              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <span className="text-[#a89b8d] text-[11px] flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-[#c99b35]" /> Localisation
                </span>
                <p className="mt-1 text-sm font-bold text-white">{selectedCustomer.city} ({selectedCustomer.address || 'Quartier standard'})</p>
              </div>

              <div className="rounded-xl bg-[#1a1513] p-3 border border-[#2b2420]">
                <span className="text-[#a89b8d] text-[11px]">Solde créance restant</span>
                <p className={`mt-1 font-serif text-sm font-bold ${selectedCustomer.outstandingBalance > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {selectedCustomer.outstandingBalance.toLocaleString()} FCFA
                </p>
              </div>
            </div>

            {/* Preferences & Notes */}
            <div className="space-y-3 text-xs">
              <div className="rounded-xl bg-[#1a1513] p-3.5 border border-[#2b2420]">
                <p className="font-bold text-[#c99b35]">Préférences Culinaires & Réception :</p>
                <p className="mt-1 text-[#d6c7b2]">{selectedCustomer.preferences || 'Aucune préférence particulière renseignée.'}</p>
              </div>

              {selectedCustomer.notes && (
                <div className="rounded-xl bg-[#1a1513] p-3.5 border border-[#2b2420]">
                  <p className="font-bold text-amber-300">Notes Internes de Gestion :</p>
                  <p className="mt-1 text-[#d6c7b2]">{selectedCustomer.notes}</p>
                </div>
              )}
            </div>

            {/* History of Projects for this Customer */}
            <div className="space-y-2">
              <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#c99b35]">
                Historique des Événements ({projects.filter((p) => p.customerId === selectedCustomer.id).length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {projects.filter((p) => p.customerId === selectedCustomer.id).map((p) => (
                  <div key={p.id} className="rounded-lg bg-[#1a1513] p-2.5 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-white">{p.name}</p>
                      <p className="text-[10px] text-[#a89b8d]">{p.eventDate} • {p.guestCount} invités • {p.status}</p>
                    </div>
                    <span className="font-serif font-bold text-[#c99b35]">
                      {p.contractAmount.toLocaleString()} FCFA
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* History of Invoices */}
            <div className="space-y-2">
              <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#c99b35]">
                Factures Associées ({invoices.filter((i) => i.customerId === selectedCustomer.id).length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {invoices.filter((i) => i.customerId === selectedCustomer.id).map((i) => (
                  <div key={i.id} className="rounded-lg bg-[#1a1513] p-2.5 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-mono text-white font-bold">{i.reference} ({i.type})</p>
                      <p className="text-[10px] text-[#a89b8d]">Échéance : {i.dueDate} • {i.status}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{i.totalAmount.toLocaleString()} FCFA</p>
                      {i.balanceDue > 0 && <span className="text-[10px] text-red-400 font-bold">Reste : {i.balanceDue.toLocaleString()}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-4">
              <h3 className="font-serif text-lg font-bold text-white">Nouveau Client Royal Flavor</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#a89b8d] hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Nom complet ou Raison Sociale *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Dr. Samuel Eboua / Société ABC"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Téléphone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domaine.cm"
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Ville</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="Douala">Douala</option>
                    <option value="Yaoundé">Yaoundé</option>
                    <option value="Kribi">Kribi</option>
                    <option value="Bafoussam">Bafoussam</option>
                    <option value="Limbé">Limbé</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Catégorie</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CustomerCategory)}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="individual">Particulier</option>
                    <option value="corporate">Entreprise</option>
                    <option value="event_planner">Event Planner</option>
                    <option value="organization">Organisation / Association</option>
                    <option value="institution">Institution</option>
                    <option value="recurring">Récurrent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Adresse / Quartier</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: Bonapriso, Rue des Palmiers"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Préférences Culinaires / Spécialités</label>
                <textarea
                  rows={2}
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="Ex: Préfère les buffets traditionnels avec Ndolé et Poulet DG..."
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Notes Internes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes de fidélisation ou protocole"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#2b2420]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg px-4 py-2 text-[#a89b8d] hover:bg-[#2b2420]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
