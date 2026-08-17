import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';
import { Badge, difficultyTone } from './Badge';
import { formatPeso, getBudgetLevel, getCostPerServing, getTotalCost } from '../lib/cost';
import { useFavorites } from '../hooks/useFavorites';
import { getIngredientVisual } from '../lib/ingredientVisuals';
import { IconClock, IconHeart } from './icons';

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const totalCost = getTotalCost(recipe.ingredients);
  const budgetLevel = getBudgetLevel(totalCost);
  const fav = isFavorite(recipe.id);
  const { Icon, bg, text } = getIngredientVisual(recipe.mainIngredient);

  return (
    <Link
      to={`/recipes/${recipe.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-sm shadow-adobo/5 transition-transform hover:-translate-y-0.5 hover:shadow-md"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(recipe.id);
        }}
        aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        className={`absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm ${
          fav ? 'text-tomato' : 'text-ink-soft'
        }`}
      >
        <IconHeart size={16} filled={fav} />
      </button>
      <div className="flex items-center justify-center bg-cream-dark/40 py-6">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${bg} ${text}`}>
          <Icon size={28} strokeWidth={1.6} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-base font-700 leading-tight text-ink">{recipe.name}</h3>
        <p className="line-clamp-2 text-xs text-ink-soft">{recipe.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          <Badge tone="mango">{budgetLevel}</Badge>
          <Badge tone={difficultyTone(recipe.difficulty)}>{recipe.difficulty}</Badge>
          <Badge tone="ink">
            <IconClock size={12} strokeWidth={2} /> {recipe.cookingTime}m
          </Badge>
        </div>
        <div className="flex items-baseline justify-between pt-1 text-sm">
          <span className="font-bold text-adobo">{formatPeso(totalCost)}</span>
          <span className="text-xs text-ink-soft">≈ {formatPeso(getCostPerServing(recipe))}/serving</span>
        </div>
      </div>
    </Link>
  );
}
