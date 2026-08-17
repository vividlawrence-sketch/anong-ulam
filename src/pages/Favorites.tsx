import { useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { recipes } from '../data/recipes';
import { RecipeCard } from '../components/RecipeCard';
import { RecipeResultCard } from '../components/RecipeResultCard';
import type { Recipe } from '../types/recipe';
import { IconDice, IconHeart, IconHeartCrack } from '../components/icons';

export function Favorites() {
  const { favorites } = useFavorites();
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id));
  const [randomPick, setRandomPick] = useState<Recipe | null>(null);

  const randomizeFromFavorites = () => {
    if (favoriteRecipes.length === 0) return;
    const pool = randomPick ? favoriteRecipes.filter((r) => r.id !== randomPick.id) : favoriteRecipes;
    const list = pool.length > 0 ? pool : favoriteRecipes;
    setRandomPick(list[Math.floor(Math.random() * list.length)]);
  };

  return (
    <div>
      <h1 className="font-display flex items-center gap-2 text-2xl font-800 text-ink">
        <IconHeart size={22} filled className="text-tomato" /> Favorites
      </h1>
      <p className="mt-1 text-sm text-ink-soft">Your saved ulam, ready anytime.</p>

      {favoriteRecipes.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-cream-dark py-14 text-center text-ink-soft">
          <IconHeartCrack size={36} strokeWidth={1.6} className="mx-auto text-ink-soft/60" />
          <p className="mt-2 text-sm">No favorites yet. Tap the heart on any ulam to save it here.</p>
        </div>
      ) : (
        <>
          <button
            onClick={randomizeFromFavorites}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-tomato to-tomato-dark px-6 py-4 font-display text-lg font-800 text-white shadow-md shadow-tomato/30 transition-transform active:scale-95"
          >
            <IconDice size={20} strokeWidth={2} /> Randomize from Favorites
          </button>

          {randomPick && (
            <div className="mt-5">
              <RecipeResultCard recipe={randomPick} onTryAnother={randomizeFromFavorites} />
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {favoriteRecipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
