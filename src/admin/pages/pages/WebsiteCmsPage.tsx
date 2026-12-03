import React, { useState } from 'react';
import {
  Globe,
  Save,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';

export const WebsiteCmsPage: React.FC = () => {
  const { websiteContent, updateWebsiteContent, publishWebsiteContent } = useAdmin();
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'contact' | 'seo'>('hero');

  // Form states initialized from context
  const [heroTitleFr, setHeroTitleFr] = useState(websiteContent.hero.titleFr);
  const [heroTitleEn, setHeroTitleEn] = useState(websiteContent.hero.titleEn);
  const [heroSubtitleFr, setHeroSubtitleFr] = useState(websiteContent.hero.subtitleFr);
  const [heroTaglineFr, setHeroTaglineFr] = useState(websiteContent.hero.taglineFr);

  const [aboutHeadingFr, setAboutHeadingFr] = useState(websiteContent.about.headingFr);
  const [aboutLeadFr, setAboutLeadFr] = useState(websiteContent.about.leadFr);
  const [directorBioFr, setDirectorBioFr] = useState(websiteContent.about.directorBioFr);

  const [primaryPhone, setPrimaryPhone] = useState(websiteContent.contact.primaryPhone);
  const [secondaryPhone, setSecondaryPhone] = useState(websiteContent.contact.secondaryPhone);
  const [whatsappNumber, setWhatsappNumber] = useState(websiteContent.contact.whatsappNumber);
  const [contactEmail, setContactEmail] = useState(websiteContent.contact.email);

  const [metaTitle, setMetaTitle] = useState(websiteContent.seo.metaTitle);
  const [metaDescription, setMetaDescription] = useState(websiteContent.seo.metaDescription);

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteContent({
      hero: {
        ...websiteContent.hero,
        titleFr: heroTitleFr,
        titleEn: heroTitleEn,
        subtitleFr: heroSubtitleFr,
        taglineFr: heroTaglineFr,
      },
      about: {
        ...websiteContent.about,
        headingFr: aboutHeadingFr,
        leadFr: aboutLeadFr,
        directorBioFr: directorBioFr,
      },
      contact: {
        ...websiteContent.contact,
        primaryPhone,
        secondaryPhone,
        whatsappNumber,
        email: contactEmail,
      },
      seo: {
        ...websiteContent.seo,
        metaTitle,
        metaDescription,
      },
    });
  };

  const handlePublish = () => {
    handleSaveDraft({ preventDefault: () => {} } as any);
    publishWebsiteContent();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Globe className="size-6 text-[#c99b35]" />
            <span>Gestion du Site Web & Contenus Publics (CMS)</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Modifiez directement les textes, accroches, informations de contact et SEO du site public sans intervention de développeur.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="flex items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs"
          >
            <Save className="size-4" />
            <span>Enregistrer Brouillon</span>
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-110"
          >
            <Sparkles className="size-4" />
            <span>Publier sur le Site Public</span>
          </button>
        </div>
      </div>

      {/* Publication Status Card */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
          <span>
            Dernière publication enregistrée en ligne :{' '}
            <strong>{websiteContent.lastPublishedAt || 'Site synchronisé'}</strong>
          </span>
        </div>
        <span className="text-[11px] font-semibold text-emerald-700">
          Statut : En ligne ✅
        </span>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-[#e2e8f0] text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('hero')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeTab === 'hero' ? 'border-[#c99b35] text-[#8e6816]' : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Page d’Accueil (Hero & Titres)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeTab === 'about' ? 'border-[#c99b35] text-[#8e6816]' : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Page « Qui sommes-nous ? »
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('contact')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeTab === 'contact' ? 'border-[#c99b35] text-[#8e6816]' : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Coordonnées & WhatsApp
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('seo')}
          className={`px-5 py-3 border-b-2 transition-all ${
            activeTab === 'seo' ? 'border-[#c99b35] text-[#8e6816]' : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
          }`}
        >
          Référencement & SEO
        </button>
      </div>

      {/* TAB 1: HERO SECTION */}
      {activeTab === 'hero' && (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 sm:p-8 shadow-xs space-y-5 text-xs max-w-3xl">
          <h3 className="font-serif text-lg font-bold text-[#0f172a]">
            Bannière Héro & Slogan Principal de la Page d'Accueil
          </h3>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Titre Héro Principal (Français) *
            </label>
            <input
              type="text"
              value={heroTitleFr}
              onChange={(e) => setHeroTitleFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Titre Héro (English Version)
            </label>
            <input
              type="text"
              value={heroTitleEn}
              onChange={(e) => setHeroTitleEn(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Sous-titre descriptif (Cuisines et positionnement)
            </label>
            <input
              type="text"
              value={heroSubtitleFr}
              onChange={(e) => setHeroSubtitleFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Accroche capacité d'invités (10 à 1 000 invités)
            </label>
            <input
              type="text"
              value={heroTaglineFr}
              onChange={(e) => setHeroTaglineFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* TAB 2: ABOUT US */}
      {activeTab === 'about' && (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 sm:p-8 shadow-xs space-y-5 text-xs max-w-3xl">
          <h3 className="font-serif text-lg font-bold text-[#0f172a]">
            Présentation de la Direction & Storytelling
          </h3>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Titre de la Section Concept
            </label>
            <input
              type="text"
              value={aboutHeadingFr}
              onChange={(e) => setAboutHeadingFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Texte d'introduction de la maison
            </label>
            <textarea
              rows={3}
              value={aboutLeadFr}
              onChange={(e) => setAboutLeadFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Biographie & Message de Chef Afah (Votre chargée événementielle)
            </label>
            <textarea
              rows={4}
              value={directorBioFr}
              onChange={(e) => setDirectorBioFr(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* TAB 3: CONTACT & WHATSAPP */}
      {activeTab === 'contact' && (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 sm:p-8 shadow-xs space-y-5 text-xs max-w-3xl">
          <h3 className="font-serif text-lg font-bold text-[#0f172a]">
            Numéros Officiels, WhatsApp & Coordonnées
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Numéro Principal de Contact *
              </label>
              <input
                type="text"
                value={primaryPhone}
                onChange={(e) => setPrimaryPhone(e.target.value)}
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Numéro Secondaire de Contact
              </label>
              <input
                type="text"
                value={secondaryPhone}
                onChange={(e) => setSecondaryPhone(e.target.value)}
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Numéro WhatsApp Officiel (format international sans +) *
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="237695511534"
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] font-mono focus:border-[#c99b35] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#334155] mb-1">
                Adresse Email Réception
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="contact@royalflavors.cm"
                className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SEO METADATA */}
      {activeTab === 'seo' && (
        <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 sm:p-8 shadow-xs space-y-5 text-xs max-w-3xl">
          <h3 className="font-serif text-lg font-bold text-[#0f172a]">
            Balises de Référencement Google & Métadonnées Sociales
          </h3>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Titre SEO & Onglet Navigateur (Meta Title) *
            </label>
            <input
              type="text"
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Description dans les résultats de recherche (Meta Description) *
            </label>
            <textarea
              rows={3}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};
