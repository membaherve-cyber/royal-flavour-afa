import React, { useState } from 'react';
import {
  Inbox,
  Search,
  Plus,
  Phone,
  Mail,
  X,
  ArrowRight,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { CustomerEnquiry, EnquirySource } from '../types';

export const EnquiriesPage: React.FC = () => {
  const { enquiries, addEnquiry, updateEnquiryStatus, setActiveTab, customers, addCustomer } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New enquiry form
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState('Mariage (150 invités)');
  const [guestCount, setGuestCount] = useState(150);
  const [source, setSource] = useState<EnquirySource>('whatsapp');
  const [notes, setNotes] = useState('');

  const filtered = enquiries.filter((e) => {
    const matchesSearch =
      e.customerName.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.includes(search) ||
      e.reference.toLowerCase().includes(search.toLowerCase()) ||
      e.eventType.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || e.source === sourceFilter;
    return matchesSearch && matchesStatus && matchesSource;
  });

  const handleCreateEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone) return;
    addEnquiry({
      customerName,
      phone,
      email: email || undefined,
      eventType,
      guestCount,
      source,
      status: 'new',
      notes: notes || undefined,
    });
    setCustomerName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setShowAddModal(false);
  };

  const handleConvertToQuote = (enq: CustomerEnquiry) => {
    // Check if customer already exists, otherwise register
    const existing = customers.find((c) => c.phone.replace(/\D/g, '') === enq.phone.replace(/\D/g, ''));
    if (!existing) {
      addCustomer({
        name: enq.customerName,
        phone: enq.phone,
        email: enq.email || '',
        city: 'Douala',
        address: 'Enregistré via demande ' + enq.reference,
        category: 'individual',
        preferences: enq.eventType,
      });
    }
    updateEnquiryStatus(enq.id, 'converted');
    setActiveTab('quotations_invoices');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Inbox className="size-6 text-[#c99b35]" />
            <span>Demandes Clients & Messages Entrants ({enquiries.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Centralisation des opportunités issues du site web, des échanges WhatsApp et des appels téléphoniques.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110 transition-all"
        >
          <Plus className="size-4" />
          <span>Enregistrer une Demande</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
          <span className="text-[11px] font-bold text-[#64748b] uppercase">Nouvelles demandes</span>
          <p className="mt-1 font-serif text-xl font-bold text-amber-600">
            {enquiries.filter((e) => e.status === 'new').length}
          </p>
          <span className="text-[10px] text-[#94a3b8]">À qualifier</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
          <span className="text-[11px] font-bold text-[#64748b] uppercase">En cours d'étude</span>
          <p className="mt-1 font-serif text-xl font-bold text-blue-600">
            {enquiries.filter((e) => e.status === 'in_review' || e.status === 'contacted').length}
          </p>
          <span className="text-[10px] text-[#94a3b8]">Contact établi</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
          <span className="text-[11px] font-bold text-[#64748b] uppercase">Converties en devis</span>
          <p className="mt-1 font-serif text-xl font-bold text-emerald-600">
            {enquiries.filter((e) => e.status === 'converted').length}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">Taux transfo : 67%</span>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
          <span className="text-[11px] font-bold text-[#64748b] uppercase">Canal WhatsApp</span>
          <p className="mt-1 font-serif text-xl font-bold text-emerald-700">
            {enquiries.filter((e) => e.source === 'whatsapp').length}
          </p>
          <span className="text-[10px] text-[#94a3b8]">Lead direct chat</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white border border-[#e2e8f0] p-3 rounded-2xl shadow-xs text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, téléphone, type d'événement..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs text-[#0f172a] placeholder-[#94a3b8] focus:border-[#c99b35] focus:outline-none focus:bg-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Tous les statuts</option>
          <option value="new">Nouvelle</option>
          <option value="in_review">En cours d'étude</option>
          <option value="contacted">Client contacté</option>
          <option value="converted">Convertie en Devis</option>
          <option value="lost">Sans suite</option>
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Toutes les sources</option>
          <option value="whatsapp">WhatsApp Direct</option>
          <option value="website">Formulaire Site Web</option>
          <option value="phone">Appel Téléphonique</option>
        </select>
      </div>

      {/* Enquiries Cards List */}
      <div className="space-y-3">
        {filtered.map((enq) => {
          const isConverted = enq.status === 'converted';

          return (
            <div
              key={enq.id}
              className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs transition-all hover:border-[#c99b35]/60 hover:shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#8e6816]">{enq.reference}</span>
                  <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[10px] font-bold text-[#475569] uppercase">
                    Source: {enq.source}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      enq.status === 'converted'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : enq.status === 'new'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}
                  >
                    {enq.status}
                  </span>
                  <span className="text-[11px] text-[#94a3b8]">{enq.createdAt}</span>
                </div>

                <h3 className="font-serif text-base font-bold text-[#0f172a]">{enq.customerName}</h3>
                <p className="text-xs font-medium text-[#475569]">
                  {enq.eventType} ({enq.guestCount} personnes) {enq.eventDate ? `• Date prévue : ${enq.eventDate}` : ''}
                </p>

                {enq.notes && (
                  <p className="text-xs text-[#64748b] italic bg-[#f8fafc] border border-[#f1f5f9] p-2.5 rounded-xl max-w-2xl">
                    "{enq.notes}"
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                  <a
                    href={`https://api.whatsapp.com/send/?phone=${enq.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-bold text-emerald-600 hover:underline"
                  >
                    <Phone className="size-3.5" />
                    <span>{enq.phone} (WhatsApp)</span>
                  </a>
                  {enq.email && (
                    <span className="text-[#64748b] flex items-center gap-1">
                      <Mail className="size-3.5" />
                      {enq.email}
                    </span>
                  )}
                  {enq.assignedTo && (
                    <span className="text-[11px] text-[#8e6816] font-semibold">
                      Assigné à : {enq.assignedTo}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`https://api.whatsapp.com/send/?phone=${enq.phone.replace(/\D/g, '')}?text=type=phone_number&app_absent=0&text=${encodeURIComponent(
                    `Bonjour ${enq.customerName}, suite à votre demande auprès de Royal Flavor by AFA pour ${enq.eventType}, nous serions ravis d'échanger pour vous établir un devis personnalisé.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-all flex items-center gap-1.5"
                >
                  <Phone className="size-3.5 text-emerald-600" />
                  <span>Répondre WhatsApp</span>
                </a>

                {!isConverted && (
                  <button
                    type="button"
                    onClick={() => handleConvertToQuote(enq)}
                    className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-110 transition-all flex items-center gap-1"
                  >
                    <span>Établir Devis</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Enquiry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Enregistrer une Demande Client</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEnquiry} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Nom du client ou entreprise *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: M. Jean-Paul Belinga"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Téléphone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domaine.cm"
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Type d'Événement</label>
                  <input
                    type="text"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    placeholder="Mariage, Anniversaire, Séminaire..."
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Nombre d'Invités</label>
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Canal de Provenance</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value as EnquirySource)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                >
                  <option value="whatsapp">WhatsApp Direct (+237 695 51 15 34)</option>
                  <option value="website">Formulaire en Ligne Site Public</option>
                  <option value="phone">Appel Téléphonique Direct</option>
                  <option value="direct">Rencontre / Visite</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Notes et détails du projet</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Détails exprimés par le client sur les menus et services souhaités..."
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
                  Enregistrer la Demande
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
