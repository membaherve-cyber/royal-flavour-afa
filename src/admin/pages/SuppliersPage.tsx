import React, { useState } from 'react';
import {
  Truck,
  Plus,
  Phone,
  MapPin,
  TrendingUp,
  AlertTriangle,
  Award,
  X,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const SuppliersPage: React.FC = () => {
  const { suppliers, addSupplier } = useAdmin();
  const [activeTab, setActiveTab] = useState<'directory' | 'price_matrix'>('price_matrix');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Douala');
  const [paymentTerms, setPaymentTerms] = useState('Comptant à la livraison');
  const [isPreferred, setIsPreferred] = useState(false);

  // Strategic Price Comparison Data (Section 8 Spec Matrix)
  const COMPARISON_PRODUCTS = [
    {
      productName: 'Poulet fermier frais / kg',
      unit: 'kg',
      supplierA: { name: 'Ferme Avicole du Wouri', price: 3200, isBest: true },
      supplierB: { name: 'Marché Ndokoti Volailles', price: 3500, isBest: false },
      supplierC: { name: 'Agro-Élevage Littoral', price: 3400, isBest: false },
      previousPrice: 3000,
      variationPct: +6.6,
    },
    {
      productName: 'Bœuf désossé 1er choix / kg',
      unit: 'kg',
      supplierA: { name: 'Boucherie Centrale Ndokoti', price: 4800, isBest: true },
      supplierB: { name: 'Abattoir Bonabéri', price: 5000, isBest: false },
      supplierC: { name: 'Boucherie Moderne Akwa', price: 5200, isBest: false },
      previousPrice: 4500,
      variationPct: +6.7,
    },
    {
      productName: 'Crevettes fraîches de Kribi / kg',
      unit: 'kg',
      supplierA: { name: 'Sandaga Marée Fraîche', price: 10200, isBest: true },
      supplierB: { name: 'Poissonnerie Youpwè', price: 10800, isBest: false },
      supplierC: { name: 'Pêcheries Côtières', price: 11500, isBest: false },
      previousPrice: 9500,
      variationPct: +7.3,
    },
    {
      productName: 'Plantains mûrs (régime moyen)',
      unit: 'régime',
      supplierA: { name: 'Coopérative Maraîchère Moungo', price: 1600, isBest: true },
      supplierB: { name: 'Marché Ndogpassi', price: 1800, isBest: false },
      supplierC: { name: 'Marché Sandaga Vivres', price: 1750, isBest: false },
      previousPrice: 1500,
      variationPct: +6.6,
    },
    {
      productName: 'Huile de palme rouge pure / litre',
      unit: 'L',
      supplierA: { name: 'Coopérative Maraîchère Moungo', price: 1800, isBest: true },
      supplierB: { name: 'Marché Sandaga', price: 1950, isBest: false },
      supplierC: { name: 'Producteurs Edea', price: 1850, isBest: false },
      previousPrice: 1800,
      variationPct: 0.0,
    },
    {
      productName: 'Eau minérale Supermont (6x1.5L)',
      unit: 'carton',
      supplierA: { name: 'Brasseries du Cameroun (Direct)', price: 2800, isBest: true },
      supplierB: { name: 'Grossiste Bassa Boissons', price: 3000, isBest: false },
      supplierC: { name: 'Dépôt Akwa', price: 3100, isBest: false },
      previousPrice: 2800,
      variationPct: 0.0,
    },
  ];

  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    addSupplier({
      name,
      contactPerson,
      phone,
      location,
      categoriesSupplied: ['meat_poultry', 'vegetables'],
      paymentTerms,
      isPreferred,
      performanceRating: 4.5,
      productPrices: [],
    });
    setName('');
    setContactPerson('');
    setPhone('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Truck className="size-6 text-[#c99b35]" />
            <span>Gestion des Fournisseurs & Comparateur de Prix d'Achat</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Surveillance stratégique des coûts matières, benchmark des prix du marché à Douala et historique des variations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
        >
          <Plus className="size-4" />
          <span>Nouveau Fournisseur</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#2b2420] text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('price_matrix')}
          className={`px-5 py-3 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'price_matrix'
              ? 'border-[#c99b35] text-[#c99b35]'
              : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          <TrendingUp className="size-4" />
          <span>Matrice Comparative des Prix Marché (Stratégique)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('directory')}
          className={`px-5 py-3 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'directory'
              ? 'border-[#c99b35] text-[#c99b35]'
              : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          <Truck className="size-4" />
          <span>Annuaire & Dettes Fournisseurs ({suppliers.length})</span>
        </button>
      </div>

      {/* TAB 1: STRATEGIC PRICE COMPARISON MATRIX (Section 8 Spec) */}
      {activeTab === 'price_matrix' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-[#d6c7b2]">
            <p className="font-bold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="size-4" />
              <span>Surveillance des Hausses de Prix (Alerte Direction)</span>
            </p>
            <p className="mt-1 text-[11px]">
              Cette matrice compare en temps réel les offres des différents grossistes partenaires à Douala et Yaoundé. Le système met en vert le fournisseur le plus économique et alerte sur les variations de prix par rapport au mois précédent.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
            <table className="w-full text-left text-xs text-[#d6c7b2]">
              <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
                <tr>
                  <th className="py-3 px-4">Produit Alimentaire</th>
                  <th className="py-3 px-4">Fournisseur A (Privilégié)</th>
                  <th className="py-3 px-4">Fournisseur B</th>
                  <th className="py-3 px-4">Fournisseur C</th>
                  <th className="py-3 px-4 text-center">Meilleur Prix</th>
                  <th className="py-3 px-4 text-center">Évolution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2b2420]">
                {COMPARISON_PRODUCTS.map((prod, idx) => (
                  <tr key={idx} className="hover:bg-[#1a1513] transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white">
                      {prod.productName}
                    </td>

                    {/* Supplier A */}
                    <td className="py-3.5 px-4">
                      <p className="text-white font-serif font-bold">{prod.supplierA.price.toLocaleString()} FCFA</p>
                      <span className="text-[10px] text-[#a89b8d] block truncate">{prod.supplierA.name}</span>
                    </td>

                    {/* Supplier B */}
                    <td className="py-3.5 px-4">
                      <p className="text-white font-serif">{prod.supplierB.price.toLocaleString()} FCFA</p>
                      <span className="text-[10px] text-[#a89b8d] block truncate">{prod.supplierB.name}</span>
                    </td>

                    {/* Supplier C */}
                    <td className="py-3.5 px-4">
                      <p className="text-white font-serif">{prod.supplierC.price.toLocaleString()} FCFA</p>
                      <span className="text-[10px] text-[#a89b8d] block truncate">{prod.supplierC.name}</span>
                    </td>

                    {/* Best Price Badge */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-1 text-xs font-bold text-emerald-300 font-mono">
                        {Math.min(prod.supplierA.price, prod.supplierB.price, prod.supplierC.price).toLocaleString()} FCFA
                      </span>
                    </td>

                    {/* Variation */}
                    <td className="py-3.5 px-4 text-center font-bold">
                      {prod.variationPct > 0 ? (
                        <span className="text-amber-400">+{prod.variationPct}% ⚠️</span>
                      ) : (
                        <span className="text-emerald-400">Stable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: SUPPLIERS DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suppliers.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-base font-bold text-white">{s.name}</span>
                    {s.isPreferred && (
                      <span className="flex items-center gap-1 rounded bg-[#c99b35]/20 px-2 py-0.5 text-[10px] font-bold text-[#c99b35]">
                        <Award className="size-3" /> Privilégié
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-300">★ {s.performanceRating} / 5</span>
                </div>

                <div className="space-y-1.5 text-xs text-[#d6c7b2]">
                  <p className="flex items-center gap-1.5 text-white">
                    <MapPin className="size-3.5 text-[#c99b35]" />
                    <span>{s.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-white font-mono">
                    <Phone className="size-3.5 text-[#c99b35]" />
                    <span>{s.phone} ({s.contactPerson})</span>
                  </p>
                  <p className="text-[11px] text-[#a89b8d] mt-1">Modalités : {s.paymentTerms}</p>
                </div>

                <div className="mt-4 rounded-xl bg-[#1a1513] border border-[#2b2420] p-3 grid grid-cols-2 gap-2 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-[#a89b8d] block">Total Achats Cumulés</span>
                    <strong className="text-white font-serif">{s.totalPurchased.toLocaleString()} FCFA</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a89b8d] block">Dette Restante à Payer</span>
                    <strong className={`font-serif ${s.outstandingPayable > 0 ? 'text-red-400 font-bold' : 'text-emerald-400'}`}>
                      {s.outstandingPayable.toLocaleString()} FCFA
                    </strong>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#2b2420] flex justify-end">
                <a
                  href={`https://wa.me/${s.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600/30 border border-emerald-500/50 px-3 py-1 text-xs font-bold text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  Contacter sur WhatsApp →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Supplier Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-md rounded-2xl border border-[#c99b35]/50 bg-[#14110f] p-6 shadow-2xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <h3 className="font-serif text-lg font-bold text-white">Nouveau Fournisseur</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSupplier} className="space-y-3">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Nom ou Enseigne *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Ferme Avicole du Wouri"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#d6c7b2] mb-1 font-semibold">Personne de contact</label>
                  <input
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="M. Kamdem"
                    className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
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
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Localisation / Marché</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Marché Sandaga, Ndokoti, Bonabéri..."
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Conditions de règlement</label>
                <input
                  type="text"
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pref"
                  checked={isPreferred}
                  onChange={(e) => setIsPreferred(e.target.checked)}
                  className="accent-[#c99b35]"
                />
                <label htmlFor="pref" className="text-[#d6c7b2] font-semibold cursor-pointer">
                  Définir comme fournisseur privilégié Royal Flavor
                </label>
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
