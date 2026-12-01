import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Printer,
  X,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { Quotation, Invoice, PaymentMethod } from '../types';
import royalLogo from '../../assets/royal-flavors-logo.png';

export const QuotationsInvoicesPage: React.FC = () => {
  const {
    quotations,
    invoices,
    customers,
    projects,
    addQuotation,
    convertQuoteToProject,
    addInvoice,
    recordCustomerPayment,
    setActiveTab,
  } = useAdmin();

  const [activeSection, setActiveSection] = useState<'quotations' | 'invoices'>('quotations');
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showAddQuoteModal, setShowAddQuoteModal] = useState(false);
  const [showAddInvoiceModal, setShowAddInvoiceModal] = useState(false);
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<Invoice | null>(null);

  // New Quote Form
  const [qCustomerId, setQCustomerId] = useState(customers[0]?.id || '');
  const [qEventType, setQEventType] = useState('Mariage Prestige');
  const [qEventDate, setQEventDate] = useState('');
  const [qEventLocation, setQEventLocation] = useState('Douala');
  const [qGuestCount, setQGuestCount] = useState(150);
  const [qItems] = useState([
    { id: '1', description: 'Formule Buffet Prestige Gastronomique', unitPrice: 12500, quantity: 150, total: 1875000 },
    { id: '2', description: 'Service en gants blancs & Maître d’hôtel', unitPrice: 150000, quantity: 1, total: 150000 },
  ]);

  // Payment Form
  const [payAmount, setPayAmount] = useState<number>(0);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('mtn_momo');
  const [payTxRef, setPayTxRef] = useState('');

  // New Invoice Form
  const [invProjectId, setInvProjectId] = useState(projects[0]?.id || '');
  const [invAmount, setInvAmount] = useState(1000000);
  const [invType, setInvType] = useState<'deposit' | 'final' | 'proforma'>('deposit');

  const handleCreateQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === qCustomerId);
    if (!cust || !qEventDate) return;

    const subtotal = qItems.reduce((acc, i) => acc + i.total, 0);

    addQuotation({
      customerId: cust.id,
      customerName: cust.name,
      customerPhone: cust.phone,
      customerEmail: cust.email,
      eventType: qEventType,
      eventDate: qEventDate,
      eventLocation: qEventLocation,
      guestCount: qGuestCount,
      items: qItems,
      subtotal,
      discountTotal: 0,
      totalAmount: subtotal,
      validUntil: new Date(Date.now() + 15 * 86400000).toISOString().substring(0, 10),
      status: 'sent',
      terms: 'Acompte de 60% à la réservation, 40% avant le début de la prestation.',
    });

    setShowAddQuoteModal(false);
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const prj = projects.find((p) => p.id === invProjectId);
    if (!prj) return;

    addInvoice({
      projectId: prj.id,
      customerId: prj.customerId,
      customerName: prj.customerName,
      type: invType,
      issueDate: new Date().toISOString().substring(0, 10),
      dueDate: new Date(Date.now() + 14 * 86400000).toISOString().substring(0, 10),
      items: [
        {
          id: `it-${Date.now()}`,
          description: `Facturation ${invType === 'deposit' ? 'Acompte' : 'Solde'} — ${prj.name}`,
          unitPrice: invAmount,
          quantity: 1,
          total: invAmount,
        },
      ],
      subtotal: invAmount,
      taxAmount: 0,
      totalAmount: invAmount,
      status: 'issued',
    });

    setShowAddInvoiceModal(false);
  };

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentModalInvoice || payAmount <= 0) return;

    recordCustomerPayment({
      invoiceId: paymentModalInvoice.id,
      invoiceReference: paymentModalInvoice.reference,
      customerId: paymentModalInvoice.customerId,
      customerName: paymentModalInvoice.customerName,
      projectId: paymentModalInvoice.projectId,
      amount: payAmount,
      paymentMethod: payMethod,
      transactionRef: payTxRef || undefined,
      paymentDate: new Date().toISOString().substring(0, 10),
      receivedBy: 'Chef Afah',
    });

    setPaymentModalInvoice(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="size-6 text-[#c99b35]" />
            <span>Devis, Facturation & Règlements Clients</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Générez des devis royaux imprimables, convertissez-les en projets en un clic, et encaissez via MoMo/Orange Money/Virement.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeSection === 'quotations' ? (
            <button
              type="button"
              onClick={() => setShowAddQuoteModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
            >
              <Plus className="size-4" />
              <span>Nouveau Devis</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddInvoiceModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
            >
              <Plus className="size-4" />
              <span>Émettre Facture</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-[#2b2420] text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveSection('quotations')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeSection === 'quotations'
              ? 'border-[#c99b35] text-[#c99b35]'
              : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Devis & Propositions ({quotations.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('invoices')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeSection === 'invoices'
              ? 'border-[#c99b35] text-[#c99b35]'
              : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Factures & Règlements ({invoices.length})
        </button>
      </div>

      {/* SECTION 1: QUOTATIONS LIST */}
      {activeSection === 'quotations' && (
        <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
          <table className="w-full text-left text-xs text-[#d6c7b2]">
            <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
              <tr>
                <th className="py-3 px-4">Référence</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Événement & Date</th>
                <th className="py-3 px-4 text-center">Invités</th>
                <th className="py-3 px-4 text-right">Montant Total</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2b2420]">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-[#1a1513] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#c99b35]">{q.reference}</td>
                  <td className="py-3.5 px-4 font-bold text-white">{q.customerName}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-white">{q.eventType}</p>
                    <p className="text-[10px] text-[#a89b8d]">{q.eventDate} ({q.eventLocation})</p>
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-white">{q.guestCount}</td>
                  <td className="py-3.5 px-4 text-right font-serif text-sm font-bold text-white">
                    {q.totalAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                        q.status === 'converted'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : q.status === 'sent'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedQuote(q)}
                      className="rounded bg-[#2b2420] px-2.5 py-1 text-[11px] font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706]"
                    >
                      Afficher Devis
                    </button>
                    {q.status !== 'converted' && (
                      <button
                        type="button"
                        onClick={() => {
                          const prj = convertQuoteToProject(q.id);
                          if (prj) {
                            setActiveTab('projects');
                          }
                        }}
                        className="rounded bg-emerald-600/30 border border-emerald-500/50 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-600 hover:text-white"
                        title="Transformer ce devis en projet confirmé avec calcul automatique des besoins"
                      >
                        Convertir en Projet →
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SECTION 2: INVOICES LIST */}
      {activeSection === 'invoices' && (
        <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
          <table className="w-full text-left text-xs text-[#d6c7b2]">
            <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
              <tr>
                <th className="py-3 px-4">Réf Facture</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Échéance</th>
                <th className="py-3 px-4 text-right">Montant Facturé</th>
                <th className="py-3 px-4 text-right">Déjà Payé</th>
                <th className="py-3 px-4 text-right">Reste Dû</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2b2420]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#1a1513] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">{inv.reference}</td>
                  <td className="py-3.5 px-4 font-bold text-white">{inv.customerName}</td>
                  <td className="py-3.5 px-4 uppercase text-[10px] font-semibold text-[#c99b35]">
                    {inv.type}
                  </td>
                  <td className="py-3.5 px-4">{inv.dueDate}</td>
                  <td className="py-3.5 px-4 text-right font-serif font-bold text-white">
                    {inv.totalAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif font-semibold text-emerald-400">
                    {inv.paidAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif font-bold">
                    {inv.balanceDue > 0 ? (
                      <span className="text-red-400">{inv.balanceDue.toLocaleString()} FCFA</span>
                    ) : (
                      <span className="text-[#a89b8d]">0</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                        inv.status === 'paid'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : inv.status === 'partially_paid'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(inv)}
                      className="rounded bg-[#2b2420] px-2.5 py-1 text-[11px] font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706]"
                    >
                      Voir Facture
                    </button>
                    {inv.balanceDue > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentModalInvoice(inv);
                          setPayAmount(inv.balanceDue);
                        }}
                        className="rounded bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-500"
                      >
                        + Encaisser
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Branded Quotation Modal (Section 7) */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedQuote(null)} />
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-[#c99b35] bg-[#ffffff] text-[#161311] p-8 shadow-2xl space-y-6">
            {/* Branded Header */}
            <div className="flex items-start justify-between border-b border-[#e6dbc7] pb-4">
              <div className="flex items-center gap-3">
                <img src={royalLogo} alt="Logo" className="h-16 w-auto" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#14110f]">Royal Flavor by AFA</h3>
                  <p className="text-xs text-[#5e544b]">Service Traiteur & Événementiel de Prestige</p>
                  <p className="text-[11px] text-[#5e544b]">Douala & Yaoundé, Cameroun • Tél : +237 695 51 15 34</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-[#c99b35] block">{selectedQuote.reference}</span>
                <span className="text-xs text-[#5e544b]">Date : {selectedQuote.createdAt}</span>
                <span className="text-xs text-[#5e544b] block">Validité : {selectedQuote.validUntil}</span>
              </div>
            </div>

            {/* Client & Event Info */}
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#fcf9f4] p-4 text-xs border border-[#e6dbc7]">
              <div>
                <p className="text-[#8e6816] font-bold uppercase text-[10px]">Client / Donneur d'ordre :</p>
                <p className="font-bold text-sm text-[#14110f] mt-0.5">{selectedQuote.customerName}</p>
                <p className="text-[#5e544b]">{selectedQuote.customerPhone}</p>
                <p className="text-[#5e544b]">{selectedQuote.customerEmail || '—'}</p>
              </div>
              <div>
                <p className="text-[#8e6816] font-bold uppercase text-[10px]">Détails Réception :</p>
                <p className="font-bold text-sm text-[#14110f] mt-0.5">{selectedQuote.eventType}</p>
                <p className="text-[#5e544b]">Date : {selectedQuote.eventDate}</p>
                <p className="text-[#5e544b]">Lieu : {selectedQuote.eventLocation} • {selectedQuote.guestCount} invités</p>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e6dbc7] text-[#8e6816] font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2">Description de la prestation</th>
                  <th className="py-2 text-right">PU (FCFA)</th>
                  <th className="py-2 text-center">Qté</th>
                  <th className="py-2 text-right">Total (FCFA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5efe4]">
                {selectedQuote.items.map((it) => (
                  <tr key={it.id}>
                    <td className="py-2.5 font-medium">{it.description}</td>
                    <td className="py-2.5 text-right font-mono">{it.unitPrice.toLocaleString()}</td>
                    <td className="py-2.5 text-center font-bold">{it.quantity}</td>
                    <td className="py-2.5 text-right font-mono font-bold">{it.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end pt-3 border-t-2 border-[#14110f]">
              <div className="w-64 space-y-1.5 text-xs">
                <div className="flex justify-between font-bold text-base text-[#14110f] border-t border-[#e6dbc7] pt-1">
                  <span>NET À PAYER :</span>
                  <span className="text-[#8e6816] font-serif">{selectedQuote.totalAmount.toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="border-t border-[#e6dbc7] pt-3 text-[11px] text-[#5e544b]">
              <p className="font-bold text-[#14110f]">Conditions & Modalités de règlement :</p>
              <p className="mt-0.5">{selectedQuote.terms}</p>
            </div>

            {/* Print & Action Buttons */}
            <div className="flex justify-end gap-2 pt-2 border-t border-[#e6dbc7]">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-lg border border-[#8e6816] px-4 py-2 text-xs font-bold text-[#8e6816] hover:bg-[#8e6816] hover:text-white"
              >
                <Printer className="size-4" />
                <span>Imprimer / PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                className="rounded-lg bg-[#14110f] px-5 py-2 text-xs font-bold text-white hover:bg-black"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Detail Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedInvoice(null)} />
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-gold bg-[#ffffff] text-[#161311] p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-[#e6dbc7] pb-4">
              <div className="flex items-center gap-3">
                <img src={royalLogo} alt="Logo" className="h-16 w-auto" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#14110f]">FACTURE COMMERCIALE</h3>
                  <p className="text-xs text-[#5e544b]">Royal Flavor by AFA — Traiteur de Prestige</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-[#c99b35] block">{selectedInvoice.reference}</span>
                <span className="text-xs text-[#5e544b]">Émise le : {selectedInvoice.issueDate}</span>
                <span className="text-xs font-bold text-red-600 block">Échéance : {selectedInvoice.dueDate}</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#fcf9f4] p-4 text-xs border border-[#e6dbc7]">
              <p className="text-[#8e6816] font-bold uppercase text-[10px]">Facturé à :</p>
              <p className="font-bold text-sm text-[#14110f] mt-0.5">{selectedInvoice.customerName}</p>
              <p className="text-[#5e544b]">Statut : <strong>{selectedInvoice.status.toUpperCase()}</strong></p>
            </div>

            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e6dbc7] text-[#8e6816] font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2">Description</th>
                  <th className="py-2 text-right">Montant (FCFA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5efe4]">
                {selectedInvoice.items.map((it) => (
                  <tr key={it.id}>
                    <td className="py-2.5 font-medium">{it.description}</td>
                    <td className="py-2.5 text-right font-mono font-bold">{it.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end pt-3 border-t-2 border-[#14110f] text-xs">
              <div className="w-64 space-y-1">
                <div className="flex justify-between">
                  <span>Total Facturé :</span>
                  <strong className="font-mono">{selectedInvoice.totalAmount.toLocaleString()} FCFA</strong>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Montant Encaissé :</span>
                  <strong className="font-mono">{selectedInvoice.paidAmount.toLocaleString()} FCFA</strong>
                </div>
                <div className="flex justify-between font-bold text-sm text-red-600 border-t pt-1">
                  <span>Reste à Payer :</span>
                  <strong className="font-mono">{selectedInvoice.balanceDue.toLocaleString()} FCFA</strong>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#e6dbc7]">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-lg border border-[#8e6816] px-4 py-2 text-xs font-bold text-[#8e6816]"
              >
                <Printer className="size-4" />
                <span>Imprimer</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="rounded-lg bg-[#14110f] px-5 py-2 text-xs font-bold text-white"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Recording Modal (Section 7) */}
      {paymentModalInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setPaymentModalInvoice(null)} />
          <div className="relative w-full max-w-md rounded-2xl border-2 border-emerald-500 bg-[#14110f] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Encaisser un Règlement</h3>
                <p className="text-xs text-[#a89b8d]">Facture : {paymentModalInvoice.reference}</p>
              </div>
              <button type="button" onClick={() => setPaymentModalInvoice(null)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Montant reçu (FCFA) *</label>
                <input
                  type="number"
                  required
                  max={paymentModalInvoice.balanceDue}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white font-serif text-base focus:border-[#c99b35] focus:outline-none"
                />
                <span className="text-[10px] text-[#a89b8d] mt-0.5 block">
                  Solde total dû sur cette facture : {paymentModalInvoice.balanceDue.toLocaleString()} FCFA
                </span>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Mode de Règlement *</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                >
                  <option value="mtn_momo">MTN Mobile Money (Compte Marchand 572100)</option>
                  <option value="orange_money">Orange Money (Compte Marchand 572200)</option>
                  <option value="bank_transfer">Virement Bancaire (BICEC 521000)</option>
                  <option value="cash">Espèces en Caisse Centrale (571000)</option>
                  <option value="cheque">Chèque Bancaire</option>
                </select>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Référence transaction (ID MoMo / Virement)</label>
                <input
                  type="text"
                  value={payTxRef}
                  onChange={(e) => setPayTxRef(e.target.value)}
                  placeholder="Ex: TX-MOMO-237699442100 / VIR-BICEC-009"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#2b2420]">
                <button
                  type="button"
                  onClick={() => setPaymentModalInvoice(null)}
                  className="rounded-lg px-4 py-2 text-[#a89b8d] hover:bg-[#2b2420]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 px-5 py-2 font-bold text-white hover:bg-emerald-500"
                >
                  Confirmer Encaissement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Quotation Modal */}
      {showAddQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddQuoteModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-4">
              <h3 className="font-serif text-lg font-bold text-white">Nouveau Devis Traiteur</h3>
              <button type="button" onClick={() => setShowAddQuoteModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateQuotation} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Client *</label>
                <select
                  value={qCustomerId}
                  onChange={(e) => setQCustomerId(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.city})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Nature de l'événement</label>
                  <input
                    type="text"
                    value={qEventType}
                    onChange={(e) => setQEventType(e.target.value)}
                    placeholder="Mariage, Gala, Anniversaire..."
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Date prévue *</label>
                  <input
                    type="date"
                    required
                    value={qEventDate}
                    onChange={(e) => setQEventDate(e.target.value)}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Lieu / Ville</label>
                  <input
                    type="text"
                    value={qEventLocation}
                    onChange={(e) => setQEventLocation(e.target.value)}
                    placeholder="Douala, Yaoundé..."
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Nombre d'invités</label>
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    value={qGuestCount}
                    onChange={(e) => setQGuestCount(Number(e.target.value))}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#2b2420]">
                <button
                  type="button"
                  onClick={() => setShowAddQuoteModal(false)}
                  className="rounded-lg px-4 py-2 text-[#a89b8d] hover:bg-[#2b2420]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
                >
                  Générer Devis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Invoice Modal */}
      {showAddInvoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddInvoiceModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-4">
              <h3 className="font-serif text-lg font-bold text-white">Émettre une Facture</h3>
              <button type="button" onClick={() => setShowAddInvoiceModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Projet / Événement lié *</label>
                <select
                  value={invProjectId}
                  onChange={(e) => setInvProjectId(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.reference} — {p.name} ({p.customerName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Type de Facture</label>
                  <select
                    value={invType}
                    onChange={(e) => setInvType(e.target.value as any)}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="deposit">Facture d’Acompte</option>
                    <option value="final">Facture de Solde / Finale</option>
                    <option value="proforma">Facture Proforma</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Montant (FCFA) *</label>
                  <input
                    type="number"
                    step={10000}
                    required
                    value={invAmount}
                    onChange={(e) => setInvAmount(Number(e.target.value))}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#2b2420]">
                <button
                  type="button"
                  onClick={() => setShowAddInvoiceModal(false)}
                  className="rounded-lg px-4 py-2 text-[#a89b8d] hover:bg-[#2b2420]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
                >
                  Émettre la Facture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
