import React from 'react';
import {
  Utensils,
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const OperationsPage: React.FC = () => {
  const { projects } = useAdmin();

  const activeProjects = projects.filter((p) => p.status !== 'completed' && p.status !== 'cancelled');

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
          <Utensils className="size-6 text-[#c99b35]" />
          <span>Opérations, Planning Culinaire & Production ({activeProjects.length} événements)</span>
        </h2>
        <p className="text-xs text-[#64748b] mt-0.5">
          Organisation du laboratoire de cuisine, fiches de production événementielles, rétroplanning J-3 à Jour J et logistique transport.
        </p>
      </div>

      {/* Production Cards */}
      <div className="space-y-6">
        {activeProjects.map((p) => (
          <div
            key={p.id}
            className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs space-y-4 hover:shadow-md transition-all"
          >
            {/* Event Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#f1f5f9] pb-3 gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#8e6816]">{p.reference}</span>
                  <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[10px] font-semibold text-[#475569]">
                    {p.guestCount} personnes
                  </span>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 uppercase">
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-lg font-bold text-[#0f172a]">{p.name}</h3>
                <p className="text-xs text-[#475569]">
                  📅 Date : <strong>{p.eventDate}</strong> • 📍 {p.eventLocation}
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3 text-right text-xs">
                <span className="text-[#64748b] block text-[10px]">Couvertures & Portions</span>
                <strong className="text-base font-serif text-[#8e6816]">{p.servingsCount} portions requises</strong>
              </div>
            </div>

            {/* Menu & Food Instructions */}
            <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 text-xs">
              <span className="font-bold text-[#8e6816] block mb-1">Menu Sélectionné & Feuille de Route Cuisine :</span>
              <p className="text-[#0f172a] leading-relaxed font-medium">{p.selectedMenu}</p>
              {p.specialInstructions && (
                <p className="mt-2 text-amber-800 text-[11px] font-semibold">
                  ⚠️ Consigne spécifique : {p.specialInstructions}
                </p>
              )}
            </div>

            {/* Production Milestones (J-3 -> Jour J) */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748b] mb-2.5">
                Rétroplanning Opérationnel de Préparation :
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3.5">
                  <span className="font-bold text-[#8e6816] flex items-center gap-1.5">
                    <Clock className="size-3.5 text-[#c99b35]" /> J-3 : Approvisionnement
                  </span>
                  <p className="text-[11px] text-[#475569] mt-1 leading-normal">
                    Réception volailles, viandes, poissons sous glace. Vérification qualité et pesée au laboratoire.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3.5">
                  <span className="font-bold text-[#8e6816] flex items-center gap-1.5">
                    <Utensils className="size-3.5 text-[#c99b35]" /> J-2 : Pré-cuissons
                  </span>
                  <p className="text-[11px] text-[#475569] mt-1 leading-normal">
                    Blanchiment feuilles Ndolé, préparation marinade spéciale Bar & Poulet DG, sauces et fonds nobles.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-3.5">
                  <span className="font-bold text-[#8e6816] flex items-center gap-1.5">
                    <Truck className="size-3.5 text-[#c99b35]" /> J-1 : Logistique & Matériel
                  </span>
                  <p className="text-[11px] text-[#475569] mt-1 leading-normal">
                    Conditionnement chafing dishes dorés, assiettes, couverts, verres en caisses scellées. Chargement camionnette.
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
                  <span className="font-bold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-emerald-600" /> Jour J : Service Royal
                  </span>
                  <p className="text-[11px] text-emerald-900 mt-1 leading-normal">
                    Arrivée sur site 4h avant. Dressage buffet or, allumage chafing dishes, accueil Maître d’hôtel.
                  </p>
                </div>
              </div>
            </div>

            {/* Equipment Checklist */}
            {p.equipmentNotes && (
              <div className="rounded-2xl bg-[#f8fafc] p-3.5 border border-[#e2e8f0] text-xs text-[#475569] flex items-start gap-2">
                <AlertCircle className="size-4 text-[#c99b35] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0f172a]">Matériel & Vaisselle prévus : </strong>
                  <span>{p.equipmentNotes}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
