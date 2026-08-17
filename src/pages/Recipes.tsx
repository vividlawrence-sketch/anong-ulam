import { useMemo, useState } from 'react';
import type { BudgetFilter, CookingTimeFilter, Difficulty, MainIngredient, Meal } from '../types/recipe';
import { MAIN_INGREDIENTS } from '../types/recipe';
import { recipes } from '../data/recipes';
import { budgetFilterLabels, getTotalCost, matchesBudgetFilter } from '../lib/cost';
import { cookingTimeLabels, matchesCookingTime } from '../lib/filters';
import { RecipeCard } from '../components/RecipeCard';
import { IconBookOpen, IconSearchOff, IconX } from '../components/icons';

const BUDGET_OPTIONS: BudgetFilter[] = ['any', 'under100', '100-200', '200-300', '300plus'];
const DIFFICULTY_OPTIONS: (Difficulty | 'any')[] = ['any', 'Easy', 'Medium', 'Hard'];
const TIME_OPTIONS: CookingTimeFilter[] = ['any', 'under30', '30-60', '60plus'];
const MEAL_OPTIONS: Meal[] = ['Any', 'Lunch', 'Dinner'];

function selectClasses() {
  return 'w-full rounded-xl border-2 border-cream-dark bg-white px-3 py-2 text-sm font-medium text-ink focus:border-mango focus:outline-none';
}

export function Recipes() {
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState<BudgetFilter>('any');
  const [ingredient, setIngredient] = useState<MainIngredient | 'any'>('any');
  const [difficulty, setDifficulty] = useState<Difficulty | 'any'>('any');
  const [time, setTime] = useState<CookingTimeFilter>('any');
  const [meal, setMeal] = useState<Meal>('Any');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return recipes.filter((r) => {
      if (q && !r.name.toLowerCase().includes(q) && !r.description.toLowerCase().includes(q)) return false;
      if (!matchesBudgetFilter(getTotalCost(r.ingredients), budget)) return false;
      if (ingredient !== 'any' && r.mainIngredient !== ingredient) return false;
      if (difficulty !== 'any' && r.difficulty !== difficulty) return false;
      if (!matchesCookingTime(r.cookingTime, time)) return false;
      if (meal !== 'Any' && r.meal !== 'Any' && r.meal !== meal) return false;
      return true;
    });
  }, [search, budget, ingredient, difficulty, time, meal]);

  const resetFilters = () => {
    setSearch('');
    setBudget('any');
    setIngredient('any');
    setDifficulty('any');
    setTime('any');
    setMeal('Any');
  };

  const hasActiveFilters =
    search || budget !== 'any' || ingredient !== 'any' || difficulty !== 'any' || time !== 'any' || meal !== 'Any';

  return (
    <div>
      <h1 className="font-display flex items-center gap-2 text-2xl font-800 text-ink">
        <IconBookOpen size={24} strokeWidth={1.7} className="text-mango-dark" /> Recipes
      </h1>
      <p className="mt-1 text-sm text-ink-soft">Browse all {recipes.length} Filipino ulam.</p>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search ulam name or ingredient..."
        className="mt-4 w-full rounded-xl border-2 border-cream-dark bg-white px-4 py-2.5 text-sm focus:border-mango focus:outline-none"
      />

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink-soft">Budget</label>
          <select className={selectClasses()} value={budget} onChange={(e) => setBudget(e.target.value as BudgetFilter)}>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {budgetFilterLabels[b]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink-soft">Main Ingredient</label>
          <select
            className={selectClasses()}
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value as MainIngredient | 'any')}
          >
            <option value="any">Any</option>
            {MAIN_INGREDIENTS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink-soft">Difficulty</label>
          <select
            className={selectClasses()}
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | 'any')}
          >
            {DIFFICULTY_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {d === 'any' ? 'Any' : d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink-soft">Cooking Time</label>
          <select className={selectClasses()} value={time} onChange={(e) => setTime(e.target.value as CookingTimeFilter)}>
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {cookingTimeLabels[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink-soft">Meal</label>
          <select className={selectClasses()} value={meal} onChange={(e) => setMeal(e.target.value as Meal)}>
            {MEAL_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        {hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-tomato/30 px-3 py-2 text-sm font-semibold text-tomato-dark transition-colors hover:bg-tomato/5"
            >
              <IconX size={14} strokeWidth={2.2} /> Clear filters
            </button>
          </div>
        )}
      </div>

      <div className="mt-5 text-sm text-ink-soft">
        {filtered.length} {filtered.length === 1 ? 'ulam' : 'ulam'} found
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-cream-dark py-12 text-center text-ink-soft">
          <IconSearchOff size={36} strokeWidth={1.6} className="mx-auto text-ink-soft/60" />
          <p className="mt-2 text-sm">No ulam matched your filters. Try adjusting them.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {filtered.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
}
