import React, { useState } from 'react';
import {
  ShoppingCart,
  Plus,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const PurchasingPage: React.FC = () => {
  const { purchaseOrders, suppliers, inventory, projects, addPurchaseOrder, receivePurchaseOrder } = useAdmin();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id || '');
  const [projectId, setProjectId] = useState(projects[0]?.id || '');
  const [itemId, setItemId] = useState(inventory[0]?.id || '');
  const [qtyOrdered, setQtyOrdered] = useState(50);
  const [unitPrice, setUnitPrice] = useState(3200);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = suppliers.find((s) => s.id === supplierId);
    const item = inventory.find((i) => i.id === itemId);
    const prj = projects.find((p) => p.id === projectId);
    if (!sup || !item) return;

    const totalAmount = qtyOrdered * unitPrice;

    addPurchaseOrder({
      supplierId: sup.id,
      supplierName: sup.name,
      projectId: prj?.id,
      projectName: prj?.name,
      requestedBy: 'Chef Afah',
      status: 'approved',
      items: [
        {
          itemId: item.id,
          itemName: item.name,
          unit: item.unit,
          quantityOrdered: qtyOrdered,
          quantityReceived: 0,
          unitPrice,
          totalPrice: totalAmount,
        },
      ],
      totalAmount,
      expectedDeliveryDate: deliveryDate || new Date().toISOString().substring(0, 10),
      notes,
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <ShoppingCart className="size-6 text-[#c99b35]" />
            <span>Achats, Approvisionnements & Bons de Commande ({purchaseOrders.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Workflow complet : Demande d’achat → Bon de Commande → Réception marchandise → Entrée en stock & Comptabilisation automatique.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
        >
          <Plus className="size-4" />
          <span>Émettre un Bon de Commande</span>
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {purchaseOrders.map((po) => {
          const isReceived = po.status === 'received_full';

          return (
            <div
              key={po.id}
              className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#c99b35]/60 hover:shadow-md transition-all"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#8e6816]">{po.reference}</span>
                  <span className="text-xs font-semibold text-[#0f172a]">
                    • Fournisseur : <strong>{po.supplierName}</strong>
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      isReceived
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {isReceived ? '✓ Réceptionné' : 'En attente de livraison'}
                  </span>
                </div>

                {po.projectName && (
                  <p className="text-xs text-[#475569] mt-1">
                    Affecté au projet : <strong className="text-[#0f172a]">{po.projectName}</strong>
                  </p>
                )}

                {/* Items preview */}
                <div className="mt-2 text-xs text-[#64748b] space-y-0.5">
                  {po.items.map((it, idx) => (
                    <p key={idx}>
                      • {it.itemName} : {it.quantityOrdered} {it.unit} à {it.unitPrice.toLocaleString()} FCFA
                    </p>
                  ))}
                </div>

                <p className="text-[11px] text-[#94a3b8] mt-1.5 flex items-center gap-3">
                  <span>📅 Livraison prévue : {po.expectedDeliveryDate}</span>
                  <span>Demandé par : {po.requestedBy}</span>
                </p>
              </div>

              <div className="flex flex-col md:items-end gap-2 shrink-0">
                <div className="text-right">
                  <span className="text-[10px] text-[#64748b] block uppercase font-bold">Montant Total</span>
                  <p className="font-serif text-lg font-bold text-[#0f172a]">
                    {po.totalAmount.toLocaleString()} FCFA
                  </p>
                </div>

                {!isReceived ? (
                  <button
                    type="button"
                    onClick={() => receivePurchaseOrder(po.id)}
                    className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 shadow-xs"
                    title="Confirmer la réception physique des denrées et mettre à jour le stock"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>Valider Réception Marchandise</span>
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="size-4 text-emerald-600" /> Stock & dette fournisseur enregistrés
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add PO Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Créer un Bon de Commande d'Approvisionnement</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePO} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Fournisseur grossiste *</label>
                <select
                  value={supplierId}
                  onChange={(e) => setSupplierId(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.location})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Projet traiteur associé (Optionnel)</label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                >
                  <option value="">-- Réserve générale / Stock de sécurité --</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.reference} — {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block font-semibold text-[#334155] mb-1">Denrée *</label>
                  <select
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-2 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    {inventory.map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Quantité</label>
                  <input
                    type="number"
                    min={1}
                    value={qtyOrdered}
                    onChange={(e) => setQtyOrdered(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Prix Unitaire</label>
                  <input
                    type="number"
                    step={100}
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Date de livraison impérative *</label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Instructions au fournisseur</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Livraison sous glace avant 9h du matin..."
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="p-3 bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] flex justify-between items-center text-xs">
                <span className="text-[#64748b]">Montant prévisionnel bon de commande :</span>
                <strong className="text-[#0f172a] font-serif text-sm">{(qtyOrdered * unitPrice).toLocaleString()} FCFA</strong>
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
                  Générer Bon de Commande
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
