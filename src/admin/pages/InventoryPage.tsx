import React, { useState } from 'react';
import {
  Package,
  Plus,
  AlertTriangle,
  History,
  X,
  Search,
  ArrowDown,
  ArrowUp,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const InventoryPage: React.FC = () => {
  const { inventory, stockMovements, adjustStock } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(inventory[0]?.id || '');
  const [adjustQty, setAdjustQty] = useState(10);
  const [adjustReason, setAdjustReason] = useState('Réapprovisionnement marché Sandaga');

  const lowStock = inventory.filter((i) => i.currentStock <= i.minimumStock);

  const filtered = inventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemId) return;
    adjustStock(selectedItemId, adjustQty, adjustReason);
    setShowAdjustModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Package className="size-6 text-[#c99b35]" />
            <span>Gestion des Stocks & Inventaire Cuisine ({inventory.length})</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Suivi des denrées fraîches, viandes, poissons, boissons et consommables avec alertes seuil minimum.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHistoryModal(true)}
            className="flex items-center gap-1.5 rounded-xl border border-[#2b2420] bg-[#1a1513] px-3.5 py-2 text-xs font-semibold text-[#d6c7b2] hover:border-[#c99b35] hover:text-white"
          >
            <History className="size-4" />
            <span>Mouvements ({stockMovements.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAdjustModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
          >
            <Plus className="size-4" />
            <span>Ajuster Stock</span>
          </button>
        </div>
      </div>

      {/* Critical Stock Alert Banner */}
      {lowStock.length > 0 && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <AlertTriangle className="size-4" />
            <span>{lowStock.length} article(s) sous le seuil d'alerte de sécurité !</span>
          </div>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {lowStock.map((it) => (
              <div key={it.id} className="rounded-lg bg-[#14110f]/80 p-2 border border-amber-500/20 flex justify-between items-center">
                <div>
                  <p className="font-bold text-white">{it.name}</p>
                  <p className="text-[10px] text-[#a89b8d]">Fournisseur : {it.primarySupplierName}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-red-400 font-bold">{it.currentStock} {it.unit}</span>
                  <span className="text-[10px] text-[#a89b8d] block">Min : {it.minimumStock}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-[#14110f] border border-[#2b2420] p-3 rounded-xl text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#a89b8d]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom de denrée ou code SKU..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#1a1513] border border-[#2b2420] text-white placeholder-[#a89b8d] focus:border-[#c99b35] focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Toutes les catégories</option>
          <option value="meat_poultry">Volailles & Viandes</option>
          <option value="fish_seafood">Poissons & Fruits de mer</option>
          <option value="vegetables">Légumes & Maraîcher</option>
          <option value="fruits">Fruits de saison</option>
          <option value="dry_ingredients">Épicerie & Ingrédients secs</option>
          <option value="beverages">Boissons & Champagnes</option>
          <option value="spices_condiments">Épices & Condiments</option>
          <option value="packaging">Emballages & Barquettes</option>
        </select>
      </div>

      {/* Stock Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
        <table className="w-full text-left text-xs text-[#d6c7b2]">
          <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
            <tr>
              <th className="py-3 px-4">Article & SKU</th>
              <th className="py-3 px-4">Catégorie</th>
              <th className="py-3 px-4">Emplacement</th>
              <th className="py-3 px-4 text-center">Stock Actuel</th>
              <th className="py-3 px-4 text-center">Seuil Min</th>
              <th className="py-3 px-4 text-right">Prix Moyen</th>
              <th className="py-3 px-4 text-right">Dernier Achat</th>
              <th className="py-3 px-4">Fournisseur Attitré</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2b2420]">
            {filtered.map((item) => {
              const isLow = item.currentStock <= item.minimumStock;
              return (
                <tr key={item.id} className="hover:bg-[#1a1513] transition-colors">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="font-mono text-[10px] text-[#c99b35]">{item.sku}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-semibold text-[#d6c7b2]">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-white">{item.location}</td>
                  <td className="py-3.5 px-4 text-center font-mono text-sm font-bold">
                    <span className={isLow ? 'text-red-400 font-bold' : 'text-white'}>
                      {item.currentStock} {item.unit}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-[#a89b8d]">
                    {item.minimumStock} {item.unit}
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif text-white">
                    {item.averagePurchasePrice.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-right font-serif text-[#c99b35]">
                    {item.lastPurchasePrice.toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#d6c7b2] truncate max-w-[150px]">
                    {item.primarySupplierName}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedItemId(item.id);
                        setShowAdjustModal(true);
                      }}
                      className="rounded bg-[#2b2420] px-2.5 py-1 text-[11px] font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706]"
                    >
                      Ajuster
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Adjust Stock Modal */}
      {showAdjustModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAdjustModal(false)} />
          <div className="relative w-full max-w-md rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-lg font-bold text-white">Ajustement de Stock</h3>
              <button type="button" onClick={() => setShowAdjustModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Article sélectionné *</label>
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                >
                  {inventory.map((it) => (
                    <option key={it.id} value={it.id}>
                      {it.name} (Stock actuel : {it.currentStock} {it.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">
                  Quantité à ajouter (+) ou déduire (-) *
                </label>
                <input
                  type="number"
                  required
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(Number(e.target.value))}
                  placeholder="Ex: 25 ou -10"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white font-mono focus:border-[#c99b35] focus:outline-none"
                />
                <span className="text-[10px] text-[#a89b8d] mt-1 block">
                  Indiquez un nombre positif pour une entrée en stock, ou négatif pour une consommation/perte.
                </span>
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Motif / Justification *</label>
                <input
                  type="text"
                  required
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="Ex: Réception marché, Consommation réception, Casse..."
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#2b2420]">
                <button
                  type="button"
                  onClick={() => setShowAdjustModal(false)}
                  className="rounded-lg px-4 py-2 text-[#a89b8d] hover:bg-[#2b2420]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
                >
                  Confirmer Mouvement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Movements History Modal (Section 10) */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowHistoryModal(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <History className="size-5 text-[#c99b35]" />
                <span>Journal des Mouvements de Stock ({stockMovements.length})</span>
              </h3>
              <button type="button" onClick={() => setShowHistoryModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {stockMovements.map((m) => (
                <div key={m.id} className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3 flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-white">{m.itemName}</strong>
                      <span className={`flex items-center gap-0.5 rounded px-1.5 py-0.2 text-[10px] font-bold ${
                        m.quantity > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                      }`}>
                        {m.quantity > 0 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                        {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#d6c7b2] mt-0.5">{m.reason}</p>
                    <p className="text-[10px] text-[#a89b8d]">Par {m.performedBy} • {m.timestamp}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#a89b8d] block">Stock :</span>
                    <span className="font-mono text-white font-bold">{m.previousStock} → {m.newStock}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
