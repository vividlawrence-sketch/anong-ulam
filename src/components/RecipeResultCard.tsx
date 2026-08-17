import { useMemo, useState } from 'react';
import type { Recipe } from '../types/recipe';
import { Badge, difficultyTone } from './Badge';
import { IngredientsTable } from './IngredientsTable';
import { formatPeso, getBudgetLabel, getBudgetLevel, getTotalCost, scaleIngredients } from '../lib/cost';
import { buildRecipeText } from '../lib/shareText';
import { useFavorites } from '../hooks/useFavorites';
import { getIngredientVisual } from '../lib/ingredientVisuals';
import { IconCart, IconCheck, IconChefHat, IconClock, IconCopy, IconDice, IconHeart, IconMinus, IconPlus, IconShare } from './icons';

const SERVING_OPTIONS = [2, 4, 6];
const MIN_SERVINGS = 1;
const MAX_SERVINGS = 50;

export function RecipeResultCard({
  recipe,
  onTryAnother,
}: {
  recipe: Recipe;
  onTryAnother?: () => void;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [servings, setServings] = useState(recipe.servings);
  const [customMode, setCustomMode] = useState(false);
  const [customInput, setCustomInput] = useState(String(recipe.servings));
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');

  const clampServings = (n: number) => Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, n));

  const applyCustomServings = (n: number) => {
    const clamped = clampServings(n);
    setServings(clamped);
    setCustomInput(String(clamped));
  };

  const startCustomMode = () => {
    setCustomMode(true);
    setCustomInput(String(servings));
  };

  const scaledIngredients = useMemo(
    () => scaleIngredients(recipe.ingredients, recipe.servings, servings),
    [recipe, servings],
  );
  const totalCost = useMemo(() => getTotalCost(scaledIngredients), [scaledIngredients]);
  const costPerServing = totalCost / servings;
  const budgetLevel = getBudgetLevel(getTotalCost(recipe.ingredients));
  const fav = isFavorite(recipe.id);
  const { Icon: IngredientIcon } = getIngredientVisual(recipe.mainIngredient);

  const handleCopy = async () => {
    const text = buildRecipeText(recipe, scaledIngredients, servings);
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 1800);
    } catch {
      // clipboard unavailable; ignore silently
    }
  };

  const handleShare = async () => {
    const text = buildRecipeText(recipe, scaledIngredients, servings);
    if (navigator.share) {
      try {
        await navigator.share({ title: recipe.name, text });
      } catch {
        // user cancelled share sheet; ignore
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="animate-pop-in overflow-hidden rounded-3xl border border-cream-dark bg-white shadow-lg shadow-adobo/5">
      {/* Header */}
      <div className="bg-gradient-to-br from-mango to-mango-dark px-5 py-6 text-white sm:px-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white">
              <IngredientIcon size={26} strokeWidth={1.6} />
            </div>
            <h2 className="font-display mt-2 text-2xl font-700 leading-tight sm:text-3xl">{recipe.name}</h2>
          </div>
          <button
            onClick={() => toggleFavorite(recipe.id)}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className={`shrink-0 rounded-full p-2.5 transition-transform active:scale-90 ${
              fav ? 'bg-white text-tomato' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <IconHeart size={20} filled={fav} />
          </button>
        </div>
        <p className="mt-2 text-sm text-white/90">{recipe.description}</p>
      </div>

      <div className="p-5 sm:p-7">
        {/* Cost summary */}
        <div className="rounded-2xl bg-cream-dark/50 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="font-display text-3xl font-700 text-adobo">{formatPeso(totalCost)}</div>
              <div className="text-xs text-ink-soft">estimated total</div>
            </div>
            <div className="text-right">
              <div className="font-display text-xl font-600 text-adobo">≈ {formatPeso(costPerServing)}</div>
              <div className="text-xs text-ink-soft">per serving</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="mango">{budgetLevel} {getBudgetLabel(budgetLevel)}</Badge>
            <Badge tone={difficultyTone(recipe.difficulty)}>{recipe.difficulty}</Badge>
            <Badge tone="ink">
              <IconClock size={12} strokeWidth={2} /> {recipe.cookingTime} mins
            </Badge>
            <Badge tone="cream">{recipe.category}</Badge>
          </div>
        </div>

        {/* Serving size selector */}
        <div className="mt-5">
          <div className="mb-2 text-sm font-semibold text-ink">Good for how many people?</div>
          <div className="flex gap-2">
            {SERVING_OPTIONS.map((n) => (
              <button
                key={n}
                onClick={() => {
                  setCustomMode(false);
                  setServings(n);
                }}
                className={`flex-1 rounded-xl border-2 py-2 text-sm font-semibold transition-colors ${
                  !customMode && servings === n
                    ? 'border-mango bg-mango/10 text-mango-dark'
                    : 'border-cream-dark text-ink-soft hover:border-mango/40'
                }`}
              >
                {n} pax
              </button>
            ))}
            <button
              onClick={startCustomMode}
              className={`flex-1 rounded-xl border-2 py-2 text-sm font-semibold transition-colors ${
                customMode
                  ? 'border-mango bg-mango/10 text-mango-dark'
                  : 'border-cream-dark text-ink-soft hover:border-mango/40'
              }`}
            >
              Custom
            </button>
          </div>

          {customMode && (
            <div className="mt-2.5 flex items-center justify-center gap-3 rounded-xl border-2 border-mango/40 bg-mango/5 py-2.5">
              <button
                onClick={() => applyCustomServings(servings - 1)}
                aria-label="Decrease servings"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-mango-dark shadow-sm transition-transform active:scale-90 disabled:opacity-30"
                disabled={servings <= MIN_SERVINGS}
              >
                <IconMinus size={16} strokeWidth={2.2} />
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={MIN_SERVINGS}
                max={MAX_SERVINGS}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onBlur={() => {
                  const parsed = parseInt(customInput, 10);
                  applyCustomServings(Number.isNaN(parsed) ? servings : parsed);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') e.currentTarget.blur();
                }}
                className="w-14 [appearance:textfield] rounded-lg border border-mango/40 bg-white py-1.5 text-center font-display text-lg font-700 text-mango-dark focus:border-mango focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <span className="text-sm font-semibold text-ink-soft">pax</span>
              <button
                onClick={() => applyCustomServings(servings + 1)}
                aria-label="Increase servings"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-mango-dark shadow-sm transition-transform active:scale-90 disabled:opacity-30"
                disabled={servings >= MAX_SERVINGS}
              >
                <IconPlus size={16} strokeWidth={2.2} />
              </button>
            </div>
          )}
        </div>

        {/* Ingredients */}
        <div className="mt-6">
          <h3 className="font-display mb-2 flex items-center gap-1.5 text-lg font-700 text-ink">
            <IconCart size={18} strokeWidth={1.8} className="text-mango-dark" /> Ingredients
          </h3>
          <IngredientsTable ingredients={scaledIngredients} />
          <p className="mt-2 text-xs text-ink-soft/80">
            Estimated Philippine market price only. Actual prices may vary depending on location, store, brand, and
            season.
          </p>
        </div>

        {/* Instructions */}
        <div className="mt-6">
          <h3 className="font-display mb-2 flex items-center gap-1.5 text-lg font-700 text-ink">
            <IconChefHat size={18} strokeWidth={1.8} className="text-mango-dark" /> How to Cook
          </h3>
          <ol className="space-y-2.5">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-xs font-bold text-leaf-dark">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Actions */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {onTryAnother && (
            <button
              onClick={onTryAnother}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-mango px-4 py-3 text-sm font-bold text-white shadow-sm shadow-mango/40 transition-transform active:scale-95 sm:col-span-1"
            >
              <IconDice size={16} strokeWidth={2} /> Try Another
            </button>
          )}
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold transition-transform active:scale-95 ${
              fav ? 'bg-tomato/10 text-tomato-dark' : 'bg-cream-dark text-ink'
            }`}
          >
            <IconHeart size={16} filled={fav} /> {fav ? 'Saved' : 'Favorite'}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-cream-dark px-4 py-3 text-sm font-bold text-ink transition-transform active:scale-95"
          >
            {copyState === 'copied' ? (
              <>
                <IconCheck size={16} strokeWidth={2} /> Copied!
              </>
            ) : (
              <>
                <IconCopy size={16} strokeWidth={1.9} /> Copy
              </>
            )}
          </button>
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-cream-dark px-4 py-3 text-sm font-bold text-ink transition-transform active:scale-95"
          >
            <IconShare size={16} strokeWidth={1.9} /> Share
          </button>
        </div>
      </div>
    </div>
  );
}
