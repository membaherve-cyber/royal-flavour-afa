import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Video,
  Trash2,
  Eye,
  X,
  Copy,
  Check,
  Search,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { MediaAsset, MediaCategory } from '../types';

export const MediaLibraryPage: React.FC = () => {
  const { mediaAssets, addMediaAsset, deleteMediaAsset, notify } = useAdmin();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Upload Form State
  const [uploadName, setUploadName] = useState('');
  const [uploadCategory, setUploadCategory] = useState<MediaCategory>('gallery');
  const [uploadType, setUploadType] = useState<'image' | 'video'>('image');
  const [uploadUrl, setUploadUrl] = useState('');

  const filtered = mediaAssets.filter((m) => {
    const matchesCat = categoryFilter === 'all' || m.category === categoryFilter;
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.filename.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    notify('URL du média copiée dans le presse-papier', 'info');
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName || !uploadUrl) return;

    addMediaAsset({
      name: uploadName,
      filename: uploadUrl.split('/').pop() || 'media-asset.jpg',
      url: uploadUrl,
      fileType: uploadType,
      mimeType: uploadType === 'image' ? 'image/jpeg' : 'video/mp4',
      category: uploadCategory,
      sizeBytes: uploadType === 'image' ? 340000 : 1800000,
      width: uploadType === 'image' ? 1200 : 1280,
      height: uploadType === 'image' ? 800 : 720,
    });

    setUploadName('');
    setUploadUrl('');
    setShowUploadModal(false);
  };

  const formatSize = (bytes: number) => {
    if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + ' Mo';
    return Math.round(bytes / 1024) + ' Ko';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <ImageIcon className="size-6 text-[#c99b35]" />
            <span>Médiathèque & Gestionnaire de Fichiers ({mediaAssets.length})</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Téléversez, prévisualisez, organisez et remplacez les photos de plats, vidéos cinématiques et logos de l'entreprise.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
        >
          <Upload className="size-4" />
          <span>Ajouter un Média</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white border border-[#e2e8f0] p-3 rounded-2xl shadow-xs text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom de fichier..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs text-[#0f172a] placeholder-[#94a3b8] focus:border-[#c99b35] focus:outline-none focus:bg-white"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#334155] font-medium focus:border-[#c99b35] focus:outline-none"
        >
          <option value="all">Tous les emplacements</option>
          <option value="about">Direction & À propos</option>
          <option value="hero">Bannière Vidéo Héro</option>
          <option value="gallery">Galerie Photos Réceptions</option>
          <option value="menus">Cartes & Plats Cuisines</option>
          <option value="logo">Logos & Emblèmes</option>
        </select>
      </div>

      {/* Media Assets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((asset) => (
          <div
            key={asset.id}
            className="rounded-2xl border border-[#e2e8f0] bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#c99b35]/60 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail Preview Area */}
              <div
                onClick={() => setPreviewAsset(asset)}
                className="relative aspect-[4/3] w-full bg-[#f1f5f9] overflow-hidden cursor-pointer group flex items-center justify-center"
              >
                {asset.fileType === 'video' ? (
                  <div className="flex flex-col items-center gap-1.5 text-[#64748b]">
                    <Video className="size-8 text-[#c99b35]" />
                    <span className="text-[10px] font-bold uppercase">Vidéo MP4</span>
                  </div>
                ) : (
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2">
                  <Eye className="size-5" />
                  <span className="text-xs font-bold">Aperçu</span>
                </div>
              </div>

              <div className="p-3.5 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="rounded bg-[#fbf3df] text-[#8e6816] font-bold px-2 py-0.5 uppercase">
                    {asset.category}
                  </span>
                  <span className="text-[#94a3b8] font-mono">{formatSize(asset.sizeBytes)}</span>
                </div>
                <h4 className="font-serif text-xs font-bold text-[#0f172a] line-clamp-1 mt-1">
                  {asset.name}
                </h4>
                <p className="text-[11px] font-mono text-[#64748b] truncate">{asset.filename}</p>
              </div>
            </div>

            <div className="p-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => handleCopyUrl(asset.id, asset.url)}
                className="inline-flex items-center gap-1 text-[#64748b] hover:text-[#0f172a] font-medium"
                title="Copier le lien"
              >
                {copiedId === asset.id ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                <span>{copiedId === asset.id ? 'Copié' : 'Lien'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm(`Supprimer le média "${asset.name}" ?`)) {
                    deleteMediaAsset(asset.id);
                  }
                }}
                className="text-[#94a3b8] hover:text-red-600 p-1 rounded transition-colors"
                title="Supprimer"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowUploadModal(false)} />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#0f172a]">Téléverser un Nouveau Média</h3>
              <button type="button" onClick={() => setShowUploadModal(false)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              <div>
                <label className="block font-semibold text-[#334155] mb-1">Nom descriptif du média *</label>
                <input
                  type="text"
                  required
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  placeholder="Ex: Plateau Ndolé Royal Crevettes"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Type de Média</label>
                  <select
                    value={uploadType}
                    onChange={(e) => setUploadType(e.target.value as any)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="image">Image (JPG, PNG, WebP)</option>
                    <option value="video">Vidéo (MP4, WebM)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#334155] mb-1">Emplacement / Section</label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as MediaCategory)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                  >
                    <option value="gallery">Galerie Photos</option>
                    <option value="menus">Menus & Spécialités</option>
                    <option value="about">Direction & Profil</option>
                    <option value="hero">Héro d'Accueil</option>
                    <option value="logo">Identité / Logo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#334155] mb-1">URL de la ressource ou chemin relatif *</label>
                <input
                  type="text"
                  required
                  value={uploadUrl}
                  onChange={(e) => setUploadUrl(e.target.value)}
                  placeholder="/images/nom-photo.jpg ou URL cloud"
                  className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#c99b35] focus:outline-none"
                />
              </div>

              <div className="rounded-xl bg-[#f8fafc] border border-dashed border-[#cbd5e1] p-4 text-center text-[#64748b]">
                <Upload className="size-6 text-[#c99b35] mx-auto mb-1" />
                <p className="text-[11px] font-semibold">Glissez-déposez vos fichiers ici</p>
                <p className="text-[10px] text-[#94a3b8] mt-0.5">Formats acceptés : JPG, PNG, WebP, MP4 (Max 15 Mo)</p>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="rounded-xl px-4 py-2 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white hover:brightness-110"
                >
                  Ajouter le Média
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-xs" onClick={() => setPreviewAsset(null)} />
          <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl border border-[#e2e8f0] space-y-4">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0f172a]">{previewAsset.name}</h3>
                <span className="text-[11px] font-mono text-[#64748b]">{previewAsset.filename}</span>
              </div>
              <button type="button" onClick={() => setPreviewAsset(null)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#0f172a] p-2 flex items-center justify-center max-h-[60vh] overflow-hidden">
              {previewAsset.fileType === 'video' ? (
                <video src={previewAsset.url} controls className="max-h-[55vh] max-w-full rounded-xl" />
              ) : (
                <img src={previewAsset.url} alt="" className="max-h-[55vh] max-w-full object-contain rounded-xl" />
              )}
            </div>

            <div className="flex justify-between items-center text-xs pt-2">
              <span className="text-[#64748b]">Taille : {formatSize(previewAsset.sizeBytes)}</span>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="rounded-xl bg-[#0f172a] px-4 py-2 font-bold text-white hover:bg-black"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
