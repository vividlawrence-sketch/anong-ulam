import { useEffect, useRef, useState } from 'react';
import type { BudgetFilter, Recipe } from '../types/recipe';
import { recipes } from '../data/recipes';
import { budgetFilterLabels, getTotalCost, matchesBudgetFilter } from '../lib/cost';
import { RecipeResultCard } from '../components/RecipeResultCard';
import { DiceRoller } from '../components/DiceRoller';
import { BowlLogo, IconDice } from '../components/icons';

const BUDGET_OPTIONS: BudgetFilter[] = ['any', 'under100', '100-200', '200-300', '300-500'];
const ROLL_DURATION_MS = 3000;

function pickRandom(budget: BudgetFilter, excludeId?: string): Recipe {
  let pool = recipes.filter((r) => matchesBudgetFilter(getTotalCost(r.ingredients), budget));
  if (pool.length === 0) pool = recipes;
  if (excludeId && pool.length > 1) {
    pool = pool.filter((r) => r.id !== excludeId);
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export function Home() {
  const [budget, setBudget] = useState<BudgetFilter>('any');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [rolling, setRolling] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleRoll = () => {
    if (rolling) return;
    setRolling(true);
    timeoutRef.current = setTimeout(() => {
      setRecipe((prev) => pickRandom(budget, prev?.id));
      setRolling(false);
    }, ROLL_DURATION_MS);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!recipe && !rolling && (
        <div className="mt-4 flex w-full flex-col items-center gap-2 text-center">
          <BowlLogo size={56} className="text-mango-dark" />
          <h1 className="font-display text-3xl font-800 text-ink sm:text-4xl">
            Hindi mo alam lulutuin?
          </h1>
          <p className="font-display text-2xl font-700 text-mango-dark sm:text-3xl">Anong Ulam?</p>
          <p className="mt-1 max-w-sm text-sm text-ink-soft">
            Piliin ang budget mo, pindutin ang button, at may lulutuin ka na — kompleto na may recipe at presyo.
          </p>
        </div>
      )}

      {/* Budget selector */}
      <div className="w-full">
        <div className="mb-2 text-center text-sm font-semibold text-ink-soft">Budget ko ay…</div>
        <div className={`flex flex-wrap justify-center gap-2 ${rolling ? 'pointer-events-none opacity-50' : ''}`}>
          {BUDGET_OPTIONS.map((b) => (
            <button
              key={b}
              onClick={() => setBudget(b)}
              disabled={rolling}
              className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                budget === b
                  ? 'border-mango bg-mango text-white'
                  : 'border-cream-dark bg-white text-ink-soft hover:border-mango/50'
              }`}
            >
              {budgetFilterLabels[b]}
            </button>
          ))}
        </div>
      </div>

      {/* Generator button */}
      <button
        onClick={handleRoll}
        disabled={rolling}
        className="flex w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-tomato to-tomato-dark px-8 py-5 font-display text-xl font-800 text-white shadow-lg shadow-tomato/30 transition-transform active:scale-95 disabled:opacity-70"
      >
        <IconDice size={22} strokeWidth={2} /> {rolling ? 'Naglalaro pa...' : "ANO'NG ULAM?"}
      </button>

      {rolling && <DiceRoller />}

      {!rolling && recipe && (
        <div className="w-full">
          <RecipeResultCard recipe={recipe} onTryAnother={handleRoll} />
        </div>
      )}

      {!recipe && !rolling && (
        <p className="text-xs text-ink-soft/70">{recipes.length}+ Filipino ulam ready to discover</p>
      )}
    </div>
  );
}
