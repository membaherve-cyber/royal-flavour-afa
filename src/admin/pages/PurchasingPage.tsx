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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <ShoppingCart className="size-6 text-[#c99b35]" />
            <span>Achats, Approvisionnements & Bons de Commande ({purchaseOrders.length})</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Workflow complet : Demande d’achat → Bon de Commande → Réception marchandise → Entrée en stock & Comptabilisation automatique.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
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
              className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#c99b35]/40 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#c99b35]">{po.reference}</span>
                  <span className="text-xs font-semibold text-white">• Fournisseur : <strong>{po.supplierName}</strong></span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      isReceived
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {isReceived ? '✓ Réceptionné' : 'En attente de livraison'}
                  </span>
                </div>

                {po.projectName && (
                  <p className="text-xs text-[#d6c7b2] mt-1">
                    Affecté au projet : <strong className="text-white">{po.projectName}</strong>
                  </p>
                )}

                {/* Items preview */}
                <div className="mt-2 text-xs text-[#a89b8d] space-y-0.5">
                  {po.items.map((it, idx) => (
                    <p key={idx}>
                      • {it.itemName} : {it.quantityOrdered} {it.unit} à {it.unitPrice.toLocaleString()} FCFA
                    </p>
                  ))}
                </div>

                <p className="text-[11px] text-[#a89b8d] mt-1.5 flex items-center gap-3">
                  <span>📅 Livraison prévue : {po.expectedDeliveryDate}</span>
                  <span>Demandé par : {po.requestedBy}</span>
                </p>
              </div>

              <div className="flex flex-col md:items-end gap-2 shrink-0">
                <div className="text-right">
                  <span className="text-[10px] text-[#a89b8d] block uppercase font-bold">Montant Total</span>
                  <p className="font-serif text-lg font-bold text-white">{po.totalAmount.toLocaleString()} FCFA</p>
                </div>

                {!isReceived ? (
                  <button
                    type="button"
                    onClick={() => receivePurchaseOrder(po.id)}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 shadow"
                    title="Confirmer la réception physique des denrées et mettre à jour le stock"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>Valider Réception Marchandise</span>
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="size-4" /> Stock & dette fournisseur enregistrés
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
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-lg font-bold text-white">Créer un Bon de Commande d'Approvisionnement</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePO} className="space-y-3">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Fournisseur grossiste *</label>
                <select
                  value={supplierId}
                  onChange={(e) => setSupplierId(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.location})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Projet traiteur associé (Optionnel)</label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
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
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Denrée à commander *</label>
                  <select
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-2 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  >
                    {inventory.map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Quantité</label>
                  <input
                    type="number"
                    min={1}
                    value={qtyOrdered}
                    onChange={(e) => setQtyOrdered(Number(e.target.value))}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Prix Unitaire (FCFA)</label>
                  <input
                    type="number"
                    step={100}
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Date de livraison impérative *</label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Instructions au fournisseur</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Livraison sous glace avant 9h du matin..."
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="p-3 bg-[#1a1513] rounded-lg border border-[#2b2420] flex justify-between items-center text-xs">
                <span className="text-[#a89b8d]">Montant prévisionnel bon de commande :</span>
                <strong className="text-white font-serif text-sm">{(qtyOrdered * unitPrice).toLocaleString()} FCFA</strong>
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
