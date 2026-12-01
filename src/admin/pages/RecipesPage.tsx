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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Utensils className="size-6 text-[#c99b35]" />
            <span>Fiches Techniques & Calcul des Coûts Recettes (Food Costing)</span>
          </h2>
          <p className="text-xs text-[#a89b8d] mt-0.5">
            Calcul automatisé du coût de revient par portion, répercussion des variations de prix fournisseurs et rentabilité cible.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('La création de nouvelles recettes est accessible à la Cheffe de Cuisine et à la Direction.')}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#c99b35] to-[#8e6816] px-4 py-2 text-xs font-bold text-[#090706] shadow hover:brightness-110"
        >
          <Plus className="size-4" />
          <span>Nouvelle Recette</span>
        </button>
      </div>

      {/* Recipes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {recipes.map((r) => {
          const ingTotal = r.ingredients.reduce((a, b) => a + b.totalCostPerServing, 0);
          const currentMargin = r.currentSellingPrice > 0 ? Math.round(((r.currentSellingPrice - r.totalCostPerServing) / r.currentSellingPrice) * 100) : 0;

          return (
            <div
              key={r.id}
              className={`rounded-2xl border bg-[#14110f] p-5 shadow-lg transition-all flex flex-col justify-between ${
                r.hasPriceIncrease ? 'border-amber-500/50' : 'border-[#2b2420]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#2b2420] pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#2b2420] px-2 py-0.5 text-[10px] font-bold uppercase text-[#c99b35]">
                      {r.category}
                    </span>
                    <span className="text-[11px] text-[#a89b8d]">Base : {r.baseServings} portions</span>
                  </div>

                  {r.hasPriceIncrease && (
                    <span className="flex items-center gap-1 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      <AlertTriangle className="size-3" />
                      Hausse ingrédients
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-bold text-white">{r.name}</h3>
                <p className="text-xs text-[#a89b8d] mt-1 line-clamp-2">{r.description}</p>

                {/* Ingredients snippet */}
                <div className="mt-3 rounded-xl bg-[#1a1513] border border-[#2b2420] p-3 text-xs space-y-1.5">
                  <p className="text-[10px] uppercase font-bold text-[#c99b35]">Ingrédients Principaux & Coût unitaire :</p>
                  <ul className="space-y-1 text-[11px] text-[#d6c7b2]">
                    {r.ingredients.map((ing) => (
                      <li key={ing.ingredientId} className="flex justify-between">
                        <span>{ing.ingredientName} ({ing.quantityPerServing} {ing.unit}/pax)</span>
                        <strong className="text-white font-mono">{ing.totalCostPerServing.toLocaleString()} FCFA</strong>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-[#2b2420] flex justify-between text-[11px] font-semibold text-[#a89b8d]">
                    <span>Coût Ingrédients : {ingTotal.toLocaleString()} FCFA</span>
                    <span>Main d’œuvre : {r.labourAllocationPerServing} FCFA</span>
                  </div>
                </div>

                {/* Financial KPIs for this recipe */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg bg-[#1a1513] p-2.5 border border-[#2b2420]">
                    <span className="text-[10px] text-[#a89b8d] block">Coût Réel / Portion</span>
                    <strong className="font-serif text-sm font-bold text-white">{r.totalCostPerServing.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="rounded-lg bg-[#1a1513] p-2.5 border border-[#2b2420]">
                    <span className="text-[10px] text-[#a89b8d] block">Prix Vente Actuel</span>
                    <strong className="font-serif text-sm font-bold text-[#c99b35]">{r.currentSellingPrice.toLocaleString()} FCFA</strong>
                  </div>
                  <div className="rounded-lg bg-[#1a1513] p-2.5 border border-[#2b2420]">
                    <span className="text-[10px] text-[#a89b8d] block">Marge Brute</span>
                    <strong className="font-serif text-sm font-bold text-emerald-400">{currentMargin}%</strong>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#2b2420] flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-semibold">
                  Conseillé : {r.recommendedSellingPrice.toLocaleString()} FCFA
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenRecipe(r)}
                  className="rounded-lg bg-[#2b2420] px-3 py-1.5 text-xs font-semibold text-[#c99b35] hover:bg-[#c99b35] hover:text-[#090706] transition-colors"
                >
                  Simulateur & Détails
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recipe Simulation Modal (Section 11) */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedRecipe(null)} />
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#c99b35] bg-[#14110f] p-6 shadow-2xl space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-[#2b2420] pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#c99b35]">Simulateur de Rentabilité Recette</span>
                <h3 className="font-serif text-xl font-bold text-white mt-0.5">{selectedRecipe.name}</h3>
              </div>
              <button type="button" onClick={() => setSelectedRecipe(null)} className="text-[#a89b8d] hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            {/* Target Margin Slider */}
            <div className="rounded-xl bg-[#1a1513] border border-[#2b2420] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Sliders className="size-4 text-[#c99b35]" />
                  Taux de Marge Cible Souhaité
                </span>
                <span className="font-serif text-lg font-bold text-emerald-400">{editMarginPct}%</span>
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

              <div className="flex justify-between text-[11px] text-[#a89b8d]">
                <span>20% (Prestation volume)</span>
                <span>45% (Standard Royal Flavor)</span>
                <span>75% (Cocktail VIP Prestige)</span>
              </div>
            </div>

            {/* Calculation Output */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#d6c7b2]">Coût de revient total / portion :</span>
                <strong className="text-white font-mono text-sm">{selectedRecipe.totalCostPerServing.toLocaleString()} FCFA</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#d6c7b2]">Prix de vente minimum recommandé :</span>
                <strong className="text-emerald-300 font-serif text-base">{selectedRecipe.recommendedSellingPrice.toLocaleString()} FCFA</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#d6c7b2]">Prix actuellement pratiqué au catalogue :</span>
                <strong className="text-[#c99b35] font-serif text-base">{selectedRecipe.currentSellingPrice.toLocaleString()} FCFA</strong>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[#2b2420]">
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                className="rounded-lg bg-[#c99b35] px-5 py-2 font-bold text-[#090706] hover:brightness-110"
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
