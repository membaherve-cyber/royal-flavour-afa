import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { UserRole } from '../types';

export const SettingsPage: React.FC = () => {
  const { auditLogs, resetAllData, currentUser, setCurrentUser } = useAdmin();
  const [subTab, setSubTab] = useState<'general' | 'roles' | 'audit'>('general');
  const [minCashThreshold, setMinCashThreshold] = useState(1500000);
  const [minMarginPct, setMinMarginPct] = useState(35);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const ROLES_INFO: Array<{ role: UserRole; label: string; desc: string; perms: string[] }> = [
    {
      role: 'owner',
      label: 'Cheffe d’Entreprise (Owner)',
      desc: 'Accès total à tous les modules, approbation des dépenses et états financiers.',
      perms: ['Tous les accès', 'Clôture comptable', 'Validation budgets', 'Fixation des prix', 'Gestion RH'],
    },
    {
      role: 'manager',
      label: 'Directeur Général',
      desc: 'Supervision des projets, relations clients, achats et validation opérationnelle.',
      perms: ['Projets & Événements', 'Clients & Devis', 'Achats & Stocks', 'Rapports d’activité'],
    },
    {
      role: 'accountant',
      label: 'Comptable',
      desc: 'Gestion des écritures, factures, encaissements, TVA, livre de trésorerie.',
      perms: ['Comptabilité OHADA', 'Journal & Grand Livre', 'Factures & Règlements', 'Dépenses'],
    },
    {
      role: 'procurement',
      label: 'Responsable Approvisionnements',
      desc: 'Négociation grossistes, bons de commande, surveillance des prix marché.',
      perms: ['Fournisseurs', 'Matrice des prix', 'Bons de commande', 'Réception de stock'],
    },
    {
      role: 'kitchen_manager',
      label: 'Cheffe de Cuisine',
      desc: 'Fiches techniques recettes, fiches de production et besoins matières.',
      perms: ['Fiches recettes', 'Coûts matières', 'Planning cuisine', 'Mouvements stocks'],
    },
    {
      role: 'staff',
      label: 'Personnel de Service & Brigade',
      desc: 'Consultation des fiches événements et plannings de service.',
      perms: ['Planning personnel', 'Fiches de route service'],
    },
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Settings className="size-6 text-[#c99b35]" />
            <span>Paramètres, Sécurité & Journal d'Audit</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Configuration de l'entreprise, seuils d'alerte de gestion, matrice des rôles et traçabilité inviolable des transactions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (confirm('Voulez-vous réinitialiser toutes les données aux valeurs de référence de démonstration ?')) {
              resetAllData();
            }
          }}
          className="flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20"
        >
          <RotateCcw className="size-4" />
          <span>Réinitialiser Données Démo</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#2b2420] text-xs font-bold">
        <button
          type="button"
          onClick={() => setSubTab('general')}
          className={`px-5 py-3 border-b-2 transition-all ${
            subTab === 'general' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Paramètres Généraux & Seuils d'Alerte
        </button>
        <button
          type="button"
          onClick={() => setSubTab('roles')}
          className={`px-5 py-3 border-b-2 transition-all ${
            subTab === 'roles' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Matrice des Rôles & Autorisations ({ROLES_INFO.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('audit')}
          className={`px-5 py-3 border-b-2 transition-all ${
            subTab === 'audit' ? 'border-[#c99b35] text-[#c99b35]' : 'border-transparent text-[#a89b8d] hover:text-white'
          }`}
        >
          Journal d'Audit Système ({auditLogs.length})
        </button>
      </div>

      {/* SUBTAB 1: GENERAL & THRESHOLDS */}
      {subTab === 'general' && (
        <form onSubmit={handleSaveSettings} className="space-y-6 max-w-2xl text-xs">
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg space-y-4">
            <h3 className="font-serif text-sm font-bold text-white flex items-center gap-2 border-b border-[#2b2420] pb-3">
              <ShieldCheck className="size-4 text-[#c99b35]" />
              <span>Identité de l'Établissement & Devise d'Exploitation</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Nom de l'Entreprise</label>
                <input
                  type="text"
                  disabled
                  value="Royal Flavor by AFA"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white opacity-80"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Devise Officielle</label>
                <input
                  type="text"
                  disabled
                  value="Franc CFA (XAF / FCFA)"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-[#c99b35] font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Contact Principal WhatsApp</label>
                <input
                  type="text"
                  disabled
                  value="+237 695 51 15 34"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white font-mono opacity-80"
                />
              </div>

              <div>
                <label className="block text-[#d6c7b2] mb-1 font-semibold">Référentiel Comptable</label>
                <input
                  type="text"
                  disabled
                  value="SYSCOHADA Révisé (Zone CEMAC)"
                  className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Management Thresholds */}
          <div className="rounded-2xl border border-[#2b2420] bg-[#14110f] p-5 shadow-lg space-y-4">
            <h3 className="font-serif text-sm font-bold text-white flex items-center gap-2 border-b border-[#2b2420] pb-3">
              <Lock className="size-4 text-[#c99b35]" />
              <span>Seuils d'Alerte de la Cheffe d'Entreprise</span>
            </h3>

            <div>
              <label className="block text-[#d6c7b2] mb-1 font-semibold">
                Seuil de Trésorerie Minimale d'Alerte (FCFA)
              </label>
              <input
                type="number"
                step={100000}
                value={minCashThreshold}
                onChange={(e) => setMinCashThreshold(Number(e.target.value))}
                className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white font-mono font-bold focus:border-[#c99b35] focus:outline-none"
              />
              <span className="text-[10px] text-[#a89b8d] mt-1 block">
                Si les liquidités passent en dessous de ce montant, l'indicateur bascule en Orange/Rouge.
              </span>
            </div>

            <div>
              <label className="block text-[#d6c7b2] mb-1 font-semibold">
                Marge Nette Minimale Exigée sur Devis (%)
              </label>
              <input
                type="number"
                min={15}
                max={60}
                value={minMarginPct}
                onChange={(e) => setMinMarginPct(Number(e.target.value))}
                className="w-full rounded-lg bg-[#1a1513] border border-[#2b2420] px-3 py-2 text-white font-mono font-bold focus:border-[#c99b35] focus:outline-none"
              />
              <span className="text-[10px] text-[#a89b8d] mt-1 block">
                Les projets prévisionnels en dessous de ce seuil afficheront une alerte de rentabilité.
              </span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#2b2420]">
              {saveSuccess ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="size-4" /> Paramètres enregistrés avec succès
                </span>
              ) : <div />}

              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
              >
                Enregistrer Configuration
              </button>
            </div>
          </div>
        </form>
      )}

      {/* SUBTAB 2: ROLES & PERMISSIONS */}
      {subTab === 'roles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLES_INFO.map((r) => {
            const isCurrent = currentUser.role === r.role;
            return (
              <div
                key={r.role}
                className={`rounded-2xl border p-5 shadow-lg flex flex-col justify-between ${
                  isCurrent ? 'border-[#c99b35] bg-[#1a1513]' : 'border-[#2b2420] bg-[#14110f]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-3">
                    <span className="font-serif text-sm font-bold text-white">{r.label}</span>
                    {isCurrent && (
                      <span className="rounded bg-[#c99b35] px-2 py-0.5 text-[10px] font-bold text-[#090706] uppercase">
                        Rôle Actif
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#d6c7b2] mb-3">{r.desc}</p>
                  <div className="space-y-1 text-[11px]">
                    <span className="text-[#a89b8d] font-bold uppercase text-[10px] block">Droits accordés :</span>
                    <div className="flex flex-wrap gap-1.5">
                      {r.perms.map((p, i) => (
                        <span key={i} className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] text-white">
                          ✓ {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {!isCurrent && (
                  <div className="mt-4 pt-3 border-t border-[#2b2420] flex justify-end">
                    <button
                      type="button"
                      onClick={() => setCurrentUser((prev) => ({ ...prev, role: r.role }))}
                      className="rounded bg-[#2b2420] px-3 py-1.5 text-xs font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706]"
                    >
                      Basculer vers ce rôle
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SUBTAB 3: AUDIT TRAIL LOG */}
      {subTab === 'audit' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-[#2b2420] bg-[#14110f] shadow-lg">
            <table className="w-full text-left text-xs text-[#d6c7b2]">
              <thead className="border-b border-[#2b2420] bg-[#1a1513] text-[11px] font-bold uppercase tracking-wider text-[#a89b8d]">
                <tr>
                  <th className="py-3 px-4">Horodatage</th>
                  <th className="py-3 px-4">Utilisateur</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Référence</th>
                  <th className="py-3 px-4">Détails de l'Opération</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2b2420]">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#1a1513] transition-colors">
                    <td className="py-3 px-4 font-mono text-[11px] text-[#a89b8d]">{log.timestamp}</td>
                    <td className="py-3 px-4 font-semibold text-white">{log.userName}</td>
                    <td className="py-3 px-4">
                      <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-mono font-bold text-[#c99b35]">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-white font-bold">{log.entityReference}</td>
                    <td className="py-3 px-4 text-[#d6c7b2]">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
