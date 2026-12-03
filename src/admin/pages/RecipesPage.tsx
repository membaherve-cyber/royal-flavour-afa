import React, { useState } from 'react';
import {
  Utensils,
  Plus,
  AlertTriangle,
  X,
  Sliders,
} from 'lucide-react';
import { useAdmin } from '../AdminContext';
import { Recipe } from '../types';

export const RecipesPage: React.FC = () => {
  const { recipes, updateRecipe } = useAdmin();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [editMarginPct, setEditMarginPct] = useState<number>(45);

  const handleOpenRecipe = (r: Recipe) => {
    setSelectedRecipe(r);
    setEditMarginPct(r.targetMarginPct);
  };

  const handleUpdateMargin = (pct: number) => {
    setEditMarginPct(pct);
    if (!selectedRecipe) return;
    const recommended = Math.round(selectedRecipe.totalCostPerServing / (1 - pct / 100));
    updateRecipe(selectedRecipe.id, {
      targetMarginPct: pct,
      recommendedSellingPrice: recommended,
    });
    setSelectedRecipe((prev) => (prev ? { ...prev, targetMarginPct: pct, recommendedSellingPrice: recommended } : null));
  };

  return (
    <div className="space-y-6 text-[#0f172a]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Utensils className="size-6 text-[#c99b35]" />
            <span>Fiches Techniques & Calcul des Coûts Recettes (Food Costing)</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            Calcul automatisé du coût de revient par portion, répercussion des variations de prix fournisseurs et rentabilité cible.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('La création de nouvelles fiches recettes est réservée à la Cheffe de Cuisine et à la Direction.')}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:brightness-110"
        >
          <Plus className="size-4" />
          <span>Nouvelle Recette</span>
        </button>
      </div>

      {/* Recipes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {recipes.map((r) => {
          const ingTotal = r.ingredients.reduce((a, b) => a + b.totalCostPerServing, 0);
          const currentMargin =
            r.currentSellingPrice > 0
              ? Math.round(((r.currentSellingPrice - r.totalCostPerServing) / r.currentSellingPrice) * 100)
              : 0;

          return (
            <div
              key={r.id}
              className={`rounded-3xl border bg-white p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
                r.hasPriceIncrease ? 'border-amber-300' : 'border-[#e2e8f0]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#fbf3df] border border-[#c99b35]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#8e6816]">
                      {r.category}
                    </span>
                    <span className="text-[11px] text-[#64748b]">Base : {r.baseServings} portions</span>
                  </div>

                  {r.hasPriceIncrease && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                      <AlertTriangle className="size-3 text-amber-600" />
                      Hausse ingrédients
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-bold text-[#0f172a]">{r.name}</h3>
                <p className="text-xs text-[#64748b] mt-1 line-clamp-2 leading-relaxed">{r.description}</p>

                {/* Ingredients snippet */}
                <div className="mt-3.5 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 text-xs space-y-1.5">
                  <p className="text-[10px] uppercase font-bold text-[#8e6816]">
                    Ingrédients Principaux & Coût unitaire :
                  </p>
                  <ul className="space-y-1 text-[11px] text-[#334155]">
                    {r.ingredients.map((ing) => (
                      <li key={ing.ingredientId} className="flex justify-between">
                        <span>
                          {ing.ingredientName} ({ing.quantityPerServing} {ing.unit}/pax)
                        </span>
                        <strong className="text-[#0f172a] font-mono">
                          {ing.totalCostPerServing.toLocaleString()} FCFA
                        </strong>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-[#e2e8f0] flex justify-between text-[11px] font-semibold text-[#64748b]">
                    <span>Coût Ingrédients : {ingTotal.toLocaleString()} FCFA</span>
                    <span>Main d’œuvre : {r.labourAllocationPerServing} FCFA</span>
                  </div>
                </div>

                {/* Financial KPIs for this recipe */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-[#f8fafc] p-2.5 border border-[#e2e8f0]">
                    <span className="text-[10px] text-[#64748b] block">Coût Réel / Portion</span>
                    <strong className="font-serif text-sm font-bold text-[#0f172a]">
                      {r.totalCostPerServing.toLocaleString()} FCFA
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] p-2.5 border border-[#e2e8f0]">
                    <span className="text-[10px] text-[#64748b] block">Prix Vente Actuel</span>
                    <strong className="font-serif text-sm font-bold text-[#8e6816]">
                      {r.currentSellingPrice.toLocaleString()} FCFA
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] p-2.5 border border-[#e2e8f0]">
                    <span className="text-[10px] text-[#64748b] block">Marge Brute</span>
                    <strong className="font-serif text-sm font-bold text-emerald-600">{currentMargin}%</strong>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#f1f5f9] flex items-center justify-between">
                <span className="text-[11px] text-emerald-700 font-semibold">
                  Conseillé : {r.recommendedSellingPrice.toLocaleString()} FCFA
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenRecipe(r)}
                  className="rounded-xl border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f8fafc] hover:border-[#94a3b8] shadow-2xs transition-colors"
                >
                  Simulateur & Détails
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recipe Simulation Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSelectedRecipe(null)} />
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#8e6816]">
                  Simulateur de Rentabilité Recette
                </span>
                <h3 className="font-serif text-xl font-bold text-[#0f172a] mt-0.5">{selectedRecipe.name}</h3>
              </div>
              <button type="button" onClick={() => setSelectedRecipe(null)} className="text-[#94a3b8] hover:text-[#0f172a]">
                <X className="size-5" />
              </button>
            </div>

            {/* Target Margin Slider */}
            <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0f172a] flex items-center gap-1.5">
                  <Sliders className="size-4 text-[#c99b35]" />
                  Taux de Marge Cible Souhaité
                </span>
                <span className="font-serif text-lg font-bold text-emerald-600">{editMarginPct}%</span>
              </div>

              <input
                type="range"
                min={20}
                max={75}
                step={1}
                value={editMarginPct}
                onChange={(e) => handleUpdateMargin(Number(e.target.value))}
                className="w-full accent-[#c99b35] cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-[#64748b]">
                <span>20% (Prestation volume)</span>
                <span>45% (Standard Royal Flavor)</span>
                <span>75% (Cocktail VIP Prestige)</span>
              </div>
            </div>

            {/* Calculation Output */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#334155]">Coût de revient total / portion :</span>
                <strong className="text-[#0f172a] font-mono text-sm">
                  {selectedRecipe.totalCostPerServing.toLocaleString()} FCFA
                </strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#334155]">Prix de vente minimum recommandé :</span>
                <strong className="text-emerald-700 font-serif text-base">
                  {selectedRecipe.recommendedSellingPrice.toLocaleString()} FCFA
                </strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#334155]">Prix actuellement pratiqué au catalogue :</span>
                <strong className="text-[#8e6816] font-serif text-base">
                  {selectedRecipe.currentSellingPrice.toLocaleString()} FCFA
                </strong>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[#f1f5f9]">
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                className="rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-5 py-2 font-bold text-white shadow-xs hover:brightness-110"
              >
                Valider & Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
