import React, { useState } from 'react';
import {
  UserCheck,
  Plus,
  Phone,
  X,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { StaffRole } from '../types';

export const StaffPage: React.FC = () => {
  const { staff, addStaffMember } = useAdmin();
  const [showAddModal, setShowAddModal] = useState(false);

  // New staff form
  const [name, setName] = useState('');
  const [role, setRole] = useState<StaffRole>('serveur');
  const [phone, setPhone] = useState('');
  const [isPermanent, setIsPermanent] = useState(false);
  const [rate, setRate] = useState(15000);
  const [specialties, setSpecialties] = useState('');

  const permanentStaff = staff.filter((s) => s.isPermanent);
  const temporaryStaff = staff.filter((s) => !s.isPermanent);

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    addStaffMember({
      name,
      role,
      phone,
      isPermanent,
      baseSalaryOrDailyRate: rate,
      status: 'active',
      specialties,
    });

    setName('');
    setPhone('');
    setSpecialties('');
    setShowAddModal(false);
  };

  const formatRole = (r: StaffRole) => {
    const map: Record<StaffRole, string> = {
      chef_executif: 'Chef Exécutif',
      second_de_cuisine: 'Second de Cuisine',
      chef_partie: 'Chef de Partie',
      commis: 'Commis de Cuisine',
      maitre_hotel: 'Maître d’Hôtel',
      serveur: 'Serveur de Gala',
      barman: 'Barman / Mixologue',
      plongeur: 'Plongeur / Hygiène',
      chauffeur_logistique: 'Chauffeur Logistique',
      decorateur: 'Décorateur Événementiel',
    };
    return map[r] || r;
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <UserCheck className="size-6 text-[#c99b35]" />
            <span>Personnel, Brigade de Cuisine & Extras ({staff.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Gestion des contrats permanents et des vacations journalières par événement pour éviter le double-comptage comptable.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
        >
          <Plus className="size-4" />
          <span>Ajouter Membre d'Équipe</span>
        </button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] font-bold uppercase">Personnel Permanent Salarié</span>
          <p className="mt-1 font-serif text-2xl font-bold text-[#0f172a]">{permanentStaff.length} personnes</p>
          <p className="text-[10px] text-[#64748b] mt-1">Chef de cuisine, second, chauffeur logistique</p>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-[#64748b] text-[11px] font-bold uppercase">Pool d'Extras & Maîtres d'hôtel</span>
          <p className="mt-1 font-serif text-2xl font-bold text-[#8e6816]">{temporaryStaff.length} mobilisables</p>
          <p className="text-[10px] text-[#64748b] mt-1">Rémunération au forfait événementiel</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs">
          <span className="text-emerald-900 text-[11px] font-bold uppercase">Règle de Gestion RH</span>
          <p className="mt-1 font-serif text-base font-bold text-emerald-700">Affectation Rigoureuse</p>
          <p className="text-[10px] text-emerald-800 mt-1">
            Les salaires fixes ne sont pas refacturés en double aux projets
          </p>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((member) => (
          <div
            key={member.id}
            className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs flex flex-col justify-between hover:border-[#c99b35]/60 hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3 mb-3">
                <span className="font-serif text-base font-bold text-[#0f172a]">{member.name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    member.isPermanent
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-[#fbf3df] text-[#8e6816] border border-[#c99b35]/30'
                  }`}
                >
                  {member.isPermanent ? 'Permanent' : 'Vacataire / Extra'}
                </span>
              </div>

              <p className="text-xs font-bold text-[#8e6816]">{formatRole(member.role)}</p>
              <p className="text-xs font-mono text-[#334155] mt-1 flex items-center gap-1.5">
                <Phone className="size-3.5 text-[#64748b]" />
                <span>{member.phone}</span>
              </p>

              {member.specialties && (
                <p className="text-[11px] text-[#64748b] mt-2 italic bg-[#f8fafc] p-2.5 rounded-xl border border-[#e2e8f0]">
                  "{member.specialties}"
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-[#64748b] block">
                  {member.isPermanent ? 'Salaire mensuel :' : 'Forfait journée / gala :'}
                </span>
                <strong className="text-[#0f172a] font-serif font-bold">
                  {member.baseSalaryOrDailyRate.toLocaleString()} FCFA
                </strong>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-[#64748b] block">Prestations :</span>
                <span className="font-bold text-[#8e6816]">{member.eventsWorkedCount} réceptions</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Nouveau Collaborateur</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStaff} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Mireille Fotso"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Fonction / Rôle</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as StaffRole)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="chef_partie">Chef de Partie</option>
                    <option value="commis">Commis de Cuisine</option>
                    <option value="maitre_hotel">Maître d’Hôtel</option>
                    <option value="serveur">Serveur</option>
                    <option value="barman">Barman</option>
                    <option value="plongeur">Plongeur</option>
                    <option value="chauffeur_logistique">Chauffeur</option>
                    <option value="decorateur">Décorateur</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Téléphone *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Statut contractuel</label>
                  <select
                    value={isPermanent ? 'perm' : 'extra'}
                    onChange={(e) => setIsPermanent(e.target.value === 'perm')}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="extra">Vacataire / Extra Événement</option>
                    <option value="perm">Permanent Salarié</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">
                    {isPermanent ? 'Salaire Mensuel (FCFA)' : 'Forfait Journée (FCFA)'}
                  </label>
                  <input
                    type="number"
                    step={1000}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">Compétences & Spécialités</label>
                <input
                  type="text"
                  value={specialties}
                  onChange={(e) => setSpecialties(e.target.value)}
                  placeholder="Ex: Maîtrise découpe poissons, protocole galas VIP..."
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
                  Ajouter au Fichier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
