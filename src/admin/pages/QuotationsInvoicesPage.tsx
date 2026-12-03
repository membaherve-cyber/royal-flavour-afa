import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Printer,
  X,
  Phone,
  Mail,
  Send,
  CheckCircle2,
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
    notify,
  } = useAdmin();

  const [activeSection, setActiveSection] = useState<'quotations' | 'invoices'>('quotations');
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showAddQuoteModal, setShowAddQuoteModal] = useState(false);
  const [showAddInvoiceModal, setShowAddInvoiceModal] = useState(false);
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<Invoice | null>(null);

  // Sharing Modals
  const [whatsappShareDoc, setWhatsappShareDoc] = useState<{ ref: string; client: string; phone: string; amount: number; type: 'devis' | 'facture' } | null>(null);
  const [emailShareDoc, setEmailShareDoc] = useState<{ ref: string; client: string; email: string; amount: number; type: 'devis' | 'facture' } | null>(null);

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

  const getWhatsAppMessage = (ref: string, client: string, amount: number, type: 'devis' | 'facture') => {
    return (
      `Bonjour ${client},\n\nVeuillez trouver ci-joint votre ${type === 'devis' ? 'devis traiteur' : 'facture'} Royal Flavor by AFA ` +
      `(Réf : ${ref}) d’un montant de ${amount.toLocaleString()} FCFA.\n\n` +
      `Notre équipe reste à votre entière disposition au +237 695 51 15 34 pour finaliser les détails de votre réception.\n\n` +
      `Cordialement,\nChef Afah — Direction Royal Flavor by AFA`
    );
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Top Navigation Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <FileText className="size-6 text-[#c99b35]" />
            <span>Devis, Facturation & Règlements Clients</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Générez des devis royaux imprimables, partagez-les en un clic sur WhatsApp / Email, et encaissez via MoMo/Orange Money/Virement.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeSection === 'quotations' ? (
            <button
              type="button"
              onClick={() => setShowAddQuoteModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
            >
              <Plus className="size-4" />
              <span>Nouveau Devis</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddInvoiceModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
            >
              <Plus className="size-4" />
              <span>Émettre Facture</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs Switcher - Clean White SaaS Tabs */}
      <div className="flex border-b border-[#e2e8f0] text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveSection('quotations')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeSection === 'quotations'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Devis & Propositions Commerciales ({quotations.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('invoices')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeSection === 'invoices'
              ? 'border-[#c99b35] text-[#8e6816]'
              : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Factures & Règlements ({invoices.length})
        </button>
      </div>

      {/* SECTION 1: QUOTATIONS LIST */}
      {activeSection === 'quotations' && (
        <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
          <table className="w-full text-left text-xs text-[#334155]">
            <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
              <tr>
                <th className="py-3.5 px-4">Référence</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Événement & Date</th>
                <th className="py-3.5 px-4 text-center">Invités</th>
                <th className="py-3.5 px-4 text-right">Montant Total</th>
                <th className="py-3.5 px-4">Statut</th>
                <th className="py-3.5 px-4 text-center">Action & Partage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-[#f8fafc] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#8e6816]">{q.reference}</td>
                  <td className="py-3.5 px-4 font-bold text-[#0f172a]">{q.customerName}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#0f172a]">{q.eventType}</p>
                    <p className="text-[10px] text-[#64748b]">{q.eventDate} ({q.eventLocation})</p>
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-[#0f172a]">{q.guestCount}</td>
                  <td className="py-3.5 px-4 text-right font-serif text-sm font-bold text-[#0f172a]">
                    {q.totalAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        q.status === 'converted'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : q.status === 'sent'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedQuote(q)}
                      className="rounded-xl border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#334155] hover:bg-[#f8fafc] shadow-2xs"
                    >
                      Afficher
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWhatsappShareDoc({
                          ref: q.reference,
                          client: q.customerName,
                          phone: q.customerPhone,
                          amount: q.totalAmount,
                          type: 'devis',
                        })
                      }
                      className="rounded-xl border border-emerald-300 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 shadow-2xs"
                      title="Partager directement par WhatsApp"
                    >
                      WhatsApp
                    </button>
                    {q.status !== 'converted' && (
                      <button
                        type="button"
                        onClick={() => {
                          const prj = convertQuoteToProject(q.id);
                          if (prj) setActiveTab('projects');
                        }}
                        className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs hover:brightness-110"
                        title="Transformer ce devis en projet confirmé"
                      >
                        Projet →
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
        <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
          <table className="w-full text-left text-xs text-[#334155]">
            <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
              <tr>
                <th className="py-3.5 px-4">Réf Facture</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Échéance</th>
                <th className="py-3.5 px-4 text-right">Montant Facturé</th>
                <th className="py-3.5 px-4 text-right">Déjà Payé</th>
                <th className="py-3.5 px-4 text-right">Reste Dû</th>
                <th className="py-3.5 px-4">Statut</th>
                <th className="py-3.5 px-4 text-center">Action & Partage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#f8fafc] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#0f172a]">{inv.reference}</td>
                  <td className="py-3.5 px-4 font-bold text-[#0f172a]">{inv.customerName}</td>
                  <td className="py-3.5 px-4 uppercase text-[10px] font-semibold text-[#8e6816]">
                    {inv.type}
                  </td>
                  <td className="py-3.5 px-4">{inv.dueDate}</td>
                  <td className="py-3.5 px-4 text-right font-serif font-bold text-[#0f172a]">
                    {inv.totalAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif font-semibold text-emerald-600">
                    {inv.paidAmount.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif font-bold">
                    {inv.balanceDue > 0 ? (
                      <span className="text-red-600">{inv.balanceDue.toLocaleString()} FCFA</span>
                    ) : (
                      <span className="text-[#94a3b8]">0</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        inv.status === 'paid'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : inv.status === 'partially_paid'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(inv)}
                      className="rounded-xl border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#334155] hover:bg-[#f8fafc] shadow-2xs"
                    >
                      Voir
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWhatsappShareDoc({
                          ref: inv.reference,
                          client: inv.customerName,
                          phone: '+237 699 44 21 00',
                          amount: inv.totalAmount,
                          type: 'facture',
                        })
                      }
                      className="rounded-xl border border-emerald-300 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 shadow-2xs"
                      title="Partager la facture par WhatsApp"
                    >
                      WhatsApp
                    </button>
                    {inv.balanceDue > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentModalInvoice(inv);
                          setPayAmount(inv.balanceDue);
                        }}
                        className="rounded-xl bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-500 shadow-2xs"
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

      {/* Official Royal Flavor Letterhead Quotation Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSelectedQuote(null)} />
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-[#161311] p-8 shadow-2xl border border-[#e2e8f0] space-y-6">
            {/* Branded Official Letterhead */}
            <div className="flex items-start justify-between border-b border-[#e2e8f0] pb-4">
              <div className="flex items-center gap-3">
                <img src={royalLogo} alt="Logo" className="h-16 w-auto drop-shadow-xs" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#14110f]">Royal Flavor by AFA</h3>
                  <p className="text-xs text-[#64748b]">Service Traiteur & Événementiel de Prestige</p>
                  <p className="text-[11px] text-[#64748b]">Douala & Yaoundé, Cameroun • Tél : +237 695 51 15 34</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-[#8e6816] block">{selectedQuote.reference}</span>
                <span className="text-xs text-[#64748b]">Date : {selectedQuote.createdAt}</span>
                <span className="text-xs text-[#64748b] block">Validité : {selectedQuote.validUntil}</span>
              </div>
            </div>

            {/* Client & Event Info */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#f8fafc] p-4 text-xs border border-[#e2e8f0]">
              <div>
                <p className="text-[#8e6816] font-bold uppercase text-[10px]">Client / Donneur d'ordre :</p>
                <p className="font-bold text-sm text-[#0f172a] mt-0.5">{selectedQuote.customerName}</p>
                <p className="text-[#64748b]">{selectedQuote.customerPhone}</p>
                <p className="text-[#64748b]">{selectedQuote.customerEmail || '—'}</p>
              </div>
              <div>
                <p className="text-[#8e6816] font-bold uppercase text-[10px]">Détails Réception :</p>
                <p className="font-bold text-sm text-[#0f172a] mt-0.5">{selectedQuote.eventType}</p>
                <p className="text-[#64748b]">Date : {selectedQuote.eventDate}</p>
                <p className="text-[#64748b]">Lieu : {selectedQuote.eventLocation} • {selectedQuote.guestCount} invités</p>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e2e8f0] text-[#8e6816] font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5">Description de la prestation</th>
                  <th className="py-2.5 text-right">PU (FCFA)</th>
                  <th className="py-2.5 text-center">Qté</th>
                  <th className="py-2.5 text-right">Total (FCFA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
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
                <div className="flex justify-between font-bold text-base text-[#14110f] border-t border-[#e2e8f0] pt-1">
                  <span>NET À PAYER :</span>
                  <span className="text-[#8e6816] font-serif">{selectedQuote.totalAmount.toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="border-t border-[#e2e8f0] pt-3 text-[11px] text-[#64748b]">
              <p className="font-bold text-[#0f172a]">Conditions & Modalités de règlement :</p>
              <p className="mt-0.5">{selectedQuote.terms}</p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e2e8f0]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setWhatsappShareDoc({
                      ref: selectedQuote.reference,
                      client: selectedQuote.customerName,
                      phone: selectedQuote.customerPhone,
                      amount: selectedQuote.totalAmount,
                      type: 'devis',
                    })
                  }
                  className="flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <Phone className="size-3.5 text-emerald-600" />
                  <span>Partager sur WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEmailShareDoc({
                      ref: selectedQuote.reference,
                      client: selectedQuote.customerName,
                      email: selectedQuote.customerEmail || '',
                      amount: selectedQuote.totalAmount,
                      type: 'devis',
                    })
                  }
                  className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#f8fafc]"
                >
                  <Mail className="size-3.5 text-[#64748b]" />
                  <span>Envoyer par Email</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 rounded-xl border border-[#8e6816] px-4 py-2 text-xs font-bold text-[#8e6816] hover:bg-[#8e6816] hover:text-white"
                >
                  <Printer className="size-4" />
                  <span>Imprimer / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuote(null)}
                  className="rounded-xl bg-[#0f172a] px-5 py-2 text-xs font-bold text-white hover:bg-black"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSelectedInvoice(null)} />
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-[#161311] p-8 shadow-2xl border border-[#e2e8f0] space-y-6">
            <div className="flex items-start justify-between border-b border-[#e2e8f0] pb-4">
              <div className="flex items-center gap-3">
                <img src={royalLogo} alt="Logo" className="h-16 w-auto drop-shadow-xs" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#14110f]">FACTURE COMMERCIALE</h3>
                  <p className="text-xs text-[#64748b]">Royal Flavor by AFA — Traiteur de Prestige</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-[#8e6816] block">{selectedInvoice.reference}</span>
                <span className="text-xs text-[#64748b]">Émise le : {selectedInvoice.issueDate}</span>
                <span className="text-xs font-bold text-red-600 block">Échéance : {selectedInvoice.dueDate}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#f8fafc] p-4 text-xs border border-[#e2e8f0]">
              <p className="text-[#8e6816] font-bold uppercase text-[10px]">Facturé à :</p>
              <p className="font-bold text-sm text-[#0f172a] mt-0.5">{selectedInvoice.customerName}</p>
              <p className="text-[#64748b]">Statut : <strong>{selectedInvoice.status.toUpperCase()}</strong></p>
            </div>

            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e2e8f0] text-[#8e6816] font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5">Description</th>
                  <th className="py-2.5 text-right">Montant (FCFA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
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

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e2e8f0]">
              <button
                type="button"
                onClick={() =>
                  setWhatsappShareDoc({
                    ref: selectedInvoice.reference,
                    client: selectedInvoice.customerName,
                    phone: '+237 699 44 21 00',
                    amount: selectedInvoice.totalAmount,
                    type: 'facture',
                  })
                }
                className="flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <Phone className="size-3.5 text-emerald-600" />
                <span>Partager Facture WhatsApp</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 rounded-xl border border-[#8e6816] px-4 py-2 text-xs font-bold text-[#8e6816]"
                >
                  <Printer className="size-4" />
                  <span>Imprimer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedInvoice(null)}
                  className="rounded-xl bg-[#0f172a] px-5 py-2 text-xs font-bold text-white"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP SHARING MODAL (Section 5 Spec) */}
      {whatsappShareDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setWhatsappShareDoc(null)} />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a] flex items-center gap-2">
                <Phone className="size-5 text-emerald-600" />
                <span>Partager par WhatsApp</span>
              </h3>
              <button type="button" onClick={() => setWhatsappShareDoc(null)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">Numéro WhatsApp Destinataire *</label>
              <input
                type="text"
                value={whatsappShareDoc.phone}
                onChange={(e) => setWhatsappShareDoc({ ...whatsappShareDoc, phone: e.target.value })}
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">Message d'accompagnement pré-rempli</label>
              <textarea
                rows={5}
                readOnly
                value={getWhatsAppMessage(whatsappShareDoc.ref, whatsappShareDoc.client, whatsappShareDoc.amount, whatsappShareDoc.type)}
                className="w-full rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 text-[11px] text-[#334155] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#f1f5f9]">
              <button
                type="button"
                onClick={() => setWhatsappShareDoc(null)}
                className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                Annuler
              </button>
              <a
                href={`https://api.whatsapp.com/send/?phone=${whatsappShareDoc.phone.replace(/\D/g, '')}?text=type=phone_number&app_absent=0&text=${encodeURIComponent(
                  getWhatsAppMessage(whatsappShareDoc.ref, whatsappShareDoc.client, whatsappShareDoc.amount, whatsappShareDoc.type)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  notify(`Document ${whatsappShareDoc.ref} partagé sur WhatsApp`, 'success');
                  setWhatsappShareDoc(null);
                }}
                className="rounded-xl bg-emerald-600 px-5 py-2 font-bold text-white hover:bg-emerald-500 shadow-xs flex items-center gap-1.5"
              >
                <Send className="size-3.5" />
                <span>Ouvrir WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* EMAIL SHARING MODAL (Section 5 Spec) */}
      {emailShareDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setEmailShareDoc(null)} />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a] flex items-center gap-2">
                <Mail className="size-5 text-[#8e6816]" />
                <span>Envoyer par Email avec PDF</span>
              </h3>
              <button type="button" onClick={() => setEmailShareDoc(null)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">Adresse Email Destinataire *</label>
              <input
                type="email"
                value={emailShareDoc.email}
                onChange={(e) => setEmailShareDoc({ ...emailShareDoc, email: e.target.value })}
                placeholder="client@domaine.cm"
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
              />
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-emerald-900 text-[11px] flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
              <span>Pièce jointe : <strong>{emailShareDoc.ref}.pdf</strong> (En-tête officiel Royal Flavor inclus)</span>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#f1f5f9]">
              <button
                type="button"
                onClick={() => setEmailShareDoc(null)}
                className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  notify(`Email avec document ${emailShareDoc.ref} envoyé avec succès à ${emailShareDoc.email}`, 'success');
                  setEmailShareDoc(null);
                }}
                className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white shadow-xs hover:brightness-110 flex items-center gap-1.5"
              >
                <Send className="size-3.5" />
                <span>Transmettre par Email</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Recording Modal */}
      {paymentModalInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setPaymentModalInvoice(null)} />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0f172a]">Encaisser un Règlement</h3>
                <p className="text-xs text-[#64748b]">Facture : {paymentModalInvoice.reference}</p>
              </div>
              <button type="button" onClick={() => setPaymentModalInvoice(null)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Montant reçu (FCFA) *</label>
                <input
                  type="number"
                  required
                  max={paymentModalInvoice.balanceDue}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-[#0f172a] font-serif text-base focus:border-[#c99b35] focus:outline-none"
                />
                <span className="text-[10px] text-[#64748b] mt-0.5 block">
                  Solde total dû sur cette facture : {paymentModalInvoice.balanceDue.toLocaleString()} FCFA
                </span>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Mode de Règlement *</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                >
                  <option value="mtn_momo">MTN Mobile Money (Compte 572100)</option>
                  <option value="orange_money">Orange Money (Compte 572200)</option>
                  <option value="bank_transfer">Virement Bancaire (BICEC 521000)</option>
                  <option value="cash">Espèces en Caisse Centrale (571000)</option>
                  <option value="cheque">Chèque Bancaire</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Référence transaction (ID MoMo / Virement)</label>
                <input
                  type="text"
                  value={payTxRef}
                  onChange={(e) => setPayTxRef(e.target.value)}
                  placeholder="Ex: MOMO-237699442100 / VIR-BICEC-009"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setPaymentModalInvoice(null)}
                  className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 font-bold text-white hover:bg-emerald-500 shadow-xs"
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
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddQuoteModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Nouveau Devis Traiteur</h3>
              <button type="button" onClick={() => setShowAddQuoteModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateQuotation} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Client *</label>
                <select
                  value={qCustomerId}
                  onChange={(e) => setQCustomerId(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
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
                  <label className="block font-semibold text-[#334155] mb-1">Nature de l'événement</label>
                  <input
                    type="text"
                    value={qEventType}
                    onChange={(e) => setQEventType(e.target.value)}
                    placeholder="Mariage, Gala, Anniversaire..."
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Date prévue *</label>
                  <input
                    type="date"
                    required
                    value={qEventDate}
                    onChange={(e) => setQEventDate(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Lieu / Ville</label>
                  <input
                    type="text"
                    value={qEventLocation}
                    onChange={(e) => setQEventLocation(e.target.value)}
                    placeholder="Douala, Yaoundé..."
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Nombre d'invités</label>
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    value={qGuestCount}
                    onChange={(e) => setQGuestCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setShowAddQuoteModal(false)}
                  className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white hover:brightness-110 shadow-xs"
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
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddInvoiceModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Émettre une Facture</h3>
              <button type="button" onClick={() => setShowAddInvoiceModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Projet / Événement lié *</label>
                <select
                  value={invProjectId}
                  onChange={(e) => setInvProjectId(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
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
                  <label className="block font-semibold text-[#334155] mb-1">Type de Facture</label>
                  <select
                    value={invType}
                    onChange={(e) => setInvType(e.target.value as any)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="deposit">Facture d’Acompte</option>
                    <option value="final">Facture de Solde / Finale</option>
                    <option value="proforma">Facture Proforma</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Montant (FCFA) *</label>
                  <input
                    type="number"
                    step={10000}
                    required
                    value={invAmount}
                    onChange={(e) => setInvAmount(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setShowAddInvoiceModal(false)}
                  className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white hover:brightness-110 shadow-xs"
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
