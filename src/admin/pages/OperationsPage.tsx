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
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <Utensils className="size-6 text-[#c99b35]" />
          <span>Opérations, Planning Culinaire & Production ({activeProjects.length} événements)</span>
        </h2>
        <p className="text-xs text-[#a89b8d] mt-0.5">
          Organisation du laboratoire de cuisine, fiches de production événementielles, rétroplanning J-3 à Jour J et logistique transport.
        </p>
      </div>

      {/* Production Cards */}
      <div className="space-y-6">
        {activeProjects.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-xl space-y-4"
          >
            {/* Event Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#2b2420] pb-3 gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#c99b35]">{p.reference}</span>
                  <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-semibold text-white">
                    {p.guestCount} personnes
                  </span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 uppercase">
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-lg font-bold text-white">{p.name}</h3>
                <p className="text-xs text-[#d6c7b2]">
                  📅 Date : <strong>{p.eventDate}</strong> • 📍 {p.eventLocation}
                </p>
              </div>

              <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3 text-right text-xs">
                <span className="text-[#a89b8d] block text-[10px]">Couvertures & Portions</span>
                <strong className="text-base font-serif text-[#c99b35]">{p.servingsCount} portions requises</strong>
              </div>
            </div>

            {/* Menu & Food Instructions */}
            <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3.5 text-xs">
              <span className="font-bold text-[#c99b35] block mb-1">Menu Sélectionné & Feuille de Route Cuisine :</span>
              <p className="text-white leading-relaxed">{p.selectedMenu}</p>
              {p.specialInstructions && (
                <p className="mt-2 text-amber-300 text-[11px] font-semibold">
                  ⚠️ Consigne spécifique : {p.specialInstructions}
                </p>
              )}
            </div>

            {/* Production Milestones (J-3 -> Jour J) */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#a89b8d] mb-2.5">
                Rétroplanning Opérationnel de Préparation :
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3">
                  <span className="font-bold text-[#c99b35] flex items-center gap-1">
                    <Clock className="size-3.5" /> J-3 : Approvisionnement
                  </span>
                  <p className="text-[11px] text-[#d6c7b2] mt-1">
                    Réception volailles, viandes, poissons sous glace. Vérification qualité et pesée au laboratoire.
                  </p>
                </div>

                <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3">
                  <span className="font-bold text-[#c99b35] flex items-center gap-1">
                    <Utensils className="size-3.5" /> J-2 : Pré-cuissons
                  </span>
                  <p className="text-[11px] text-[#d6c7b2] mt-1">
                    Blanchiment feuilles Ndolé, préparation marinade spéciale Bar & Poulet DG, sauces et fonds nobles.
                  </p>
                </div>

                <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-3">
                  <span className="font-bold text-[#c99b35] flex items-center gap-1">
                    <Truck className="size-3.5" /> J-1 : Logistique & Matériel
                  </span>
                  <p className="text-[11px] text-[#d6c7b2] mt-1">
                    Conditionnement chafing dishes dorés, assiettes, couverts, verres en caisses scellées. Chargement camionnette.
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3">
                  <span className="font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="size-3.5" /> Jour J : Service Royal
                  </span>
                  <p className="text-[11px] text-emerald-200 mt-1">
                    Arrivée sur site 4h avant. Dressage buffet or, allumage chafing dishes, accueil Maître d’hôtel.
                  </p>
                </div>
              </div>
            </div>

            {/* Equipment Checklist */}
            {p.equipmentNotes && (
              <div className="rounded-lg bg-[#1a1513] p-3 border border-[#2b2420] text-xs text-[#d6c7b2] flex items-start gap-2">
                <AlertCircle className="size-4 text-[#c99b35] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Matériel & Vaisselle prévus : </strong>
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
