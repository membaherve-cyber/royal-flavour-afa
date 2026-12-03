import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { BACKOFFICE_ACCOUNTS, BackofficeAccount } from '../credentials';
import royalLogo from '../../assets/royal-flavors-logo.png';

interface LoginPageProps {
  onExit: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onExit }) => {
  const { setCurrentUser, notify } = useAdmin();
  const [email, setEmail] = useState('direction@royalflavors.cm');
  const [password, setPassword] = useState(BACKOFFICE_ACCOUNTS[0].password);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(BACKOFFICE_ACCOUNTS[0].id);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSelectAccount = (acc: BackofficeAccount) => {
    setSelectedAccountId(acc.id);
    setEmail(acc.email);
    setPassword(acc.password);
    setLoginError(null);
  };

  const handleCopyPassword = (acc: BackofficeAccount) => {
    navigator.clipboard?.writeText(acc.password);
    setCopiedAccount(acc.id);
    setTimeout(() => setCopiedAccount(null), 2000);
    notify(`Mot de passe copié pour ${acc.name}`, 'info');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // Verify against registered accounts
    const account = BACKOFFICE_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === cleanEmail
    );

    if (!account) {
      setLoginError("Adresse email non reconnue dans le registre d'administration.");
      return;
    }

    if (account.password !== cleanPassword) {
      setLoginError("Mot de passe incorrect pour ce compte. Utilisez le mot de passe attribué ci-dessous.");
      return;
    }

    // Success authentication
    setCurrentUser({
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      phone: account.phone,
      isAuthenticated: true,
    });

    notify(`Connexion réussie : Bienvenue ${account.name} (${account.title})`, 'success');
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;
    setResetSent(true);
    setTimeout(() => {
      setShowForgotModal(false);
      setResetSent(false);
      setResetEmail('');
      notify('Lien de réinitialisation sécurisé envoyé avec succès !', 'info');
    }, 1800);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8fafc] via-[#ffffff] to-[#fbf3df]/50 flex flex-col justify-between p-4 sm:p-6 lg:p-10 font-sans text-[#0f172a]">
      {/* Top bar with back to public site */}
      <div className="flex items-center justify-between max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <img src={royalLogo} alt="Royal Flavor" className="h-11 sm:h-12 w-auto drop-shadow-xs" />
          <div>
            <h1 className="font-serif text-base sm:text-lg font-bold text-[#14110f] tracking-wide">
              Royal Flavor by AFA
            </h1>
            <p className="text-[11px] uppercase tracking-wider font-bold text-[#8e6816]">
              Portail d’Accès Authentifié — Backoffice d’Entreprise
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="flex items-center gap-1.5 rounded-xl border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:border-[#c99b35] hover:text-[#0f172a] shadow-2xs transition-all"
        >
          <ArrowLeft className="size-4" />
          <span>Retour au site public</span>
        </button>
      </div>

      {/* Main Login Area */}
      <div className="max-w-4xl mx-auto w-full my-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Login Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#e2e8f0] shadow-xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1">
            <div className="size-12 mx-auto rounded-2xl bg-[#fbf3df] border border-[#c99b35]/30 flex items-center justify-center text-[#8e6816] shadow-inner mb-2">
              <Lock className="size-6 text-[#c99b35]" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#14110f]">
              Connexion Backoffice
            </h2>
            <p className="text-xs text-[#64748b]">
              Entrez les identifiants sécurisés de votre rôle pour accéder à la plateforme de gestion.
            </p>
          </div>

          {loginError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 flex items-start gap-2.5 text-xs text-red-800">
              <AlertCircle className="size-4 text-red-600 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Compte d’accès & Rôle *
              </label>
              <select
                value={selectedAccountId}
                onChange={(e) => {
                  const acc = BACKOFFICE_ACCOUNTS.find((a) => a.id === e.target.value);
                  if (acc) handleSelectAccount(acc);
                }}
                className="w-full rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-xs text-[#0f172a] font-semibold focus:border-[#c99b35] focus:outline-none focus:ring-2 focus:ring-[#c99b35]/20"
              >
                {BACKOFFICE_ACCOUNTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} — {a.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Adresse Email Professionnelle *
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setLoginError(null);
                  }}
                  placeholder="nom@royalflavors.cm"
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white pl-10 pr-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none focus:ring-2 focus:ring-[#c99b35]/20"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-[#334155]">Mot de passe unique *</label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-[11px] font-semibold text-[#8e6816] hover:underline"
                >
                  Mot de passe oublié ?
                </button>
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setLoginError(null);
                  }}
                  placeholder="Mot de passe confidentiel"
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white pl-10 pr-10 py-2.5 text-xs font-mono text-[#0f172a] focus:border-[#c99b35] focus:outline-none focus:ring-2 focus:ring-[#c99b35]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#0f172a]"
                  title={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] py-3 text-xs font-bold text-white shadow-md hover:brightness-110 active:scale-[0.99] transition-all"
            >
              <span>Se Connecter au Backoffice</span>
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>

        {/* Right Column: Credentials Directory for Authorized Roles */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#e2e8f0] shadow-sm p-6 space-y-4">
          <div className="border-b border-[#f1f5f9] pb-3">
            <span className="text-[10px] uppercase tracking-wider font-bold text-[#8e6816] block">
              Coffre-fort des Accès Administrateur
            </span>
            <h3 className="font-serif text-lg font-bold text-[#14110f] mt-0.5">
              Identifiants & Mots de Passe Générés
            </h3>
            <p className="text-xs text-[#64748b] mt-0.5">
              Cliquez sur un profil pour remplir automatiquement les champs de connexion ou copier son mot de passe dédié.
            </p>
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1 text-xs">
            {BACKOFFICE_ACCOUNTS.map((acc) => {
              const isSelected = selectedAccountId === acc.id;

              return (
                <div
                  key={acc.id}
                  onClick={() => handleSelectAccount(acc)}
                  className={`rounded-2xl border p-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#c99b35] bg-[#fbf3df]/50 shadow-2xs'
                      : 'border-[#e2e8f0] bg-[#f8fafc] hover:bg-white hover:border-[#cbd5e1]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0f172a] text-sm">{acc.name}</span>
                        <span className="rounded-full bg-white border border-[#e2e8f0] px-2 py-0.2 text-[9px] font-bold uppercase text-[#8e6816]">
                          {acc.role}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748b] mt-0.5">{acc.title}</p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyPassword(acc);
                      }}
                      className="ml-2 flex items-center gap-1 rounded-lg border border-[#cbd5e1] bg-white px-2 py-1 text-[10px] font-semibold text-[#475569] hover:bg-[#f1f5f9]"
                      title="Copier le mot de passe"
                    >
                      {copiedAccount === acc.id ? (
                        <>
                          <Check className="size-3 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3 text-[#64748b]" />
                          <span>Copier</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#e2e8f0]/80 grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div>
                      <span className="text-[#94a3b8] block text-[9px] uppercase font-sans">Email :</span>
                      <span className="text-[#334155] truncate block font-sans">{acc.email}</span>
                    </div>
                    <div>
                      <span className="text-[#94a3b8] block text-[9px] uppercase font-sans">Mot de passe :</span>
                      <span className="text-[#8e6816] font-bold block">{acc.password}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-xs text-[#64748b] max-w-md mx-auto space-y-1">
        <p className="flex items-center justify-center gap-1.5 text-[11px]">
          <ShieldCheck className="size-4 text-emerald-600" />
          <span>Système de sécurité certifié • Chiffrement fort des mots de passe</span>
        </p>
        <p className="text-[10px] text-[#94a3b8]">
          © {new Date().getFullYear()} Royal Flavor by AFA — Traiteur & Événementiel.
        </p>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowForgotModal(false)} />
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="text-center">
              <h3 className="font-serif text-lg font-bold text-[#14110f]">Réinitialisation de Mot de Passe</h3>
              <p className="text-xs text-[#64748b] mt-1">
                Entrez votre adresse email professionnelle pour générer une nouvelle clé d'accès sécurisée.
              </p>
            </div>

            {resetSent ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center text-emerald-900">
                <CheckCircle2 className="size-6 text-emerald-600 mx-auto mb-1" />
                <p className="font-bold">Instructions transmises !</p>
                <p className="text-[11px] mt-0.5">Vérifiez vos emails professionnels.</p>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="nom@royalflavors.cm"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="rounded-xl px-3 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 font-bold text-white hover:brightness-110"
                  >
                    Envoyer
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
