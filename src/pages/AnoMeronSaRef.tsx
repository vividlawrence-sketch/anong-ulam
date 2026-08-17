import { useMemo, useState } from 'react';
import { recipes } from '../data/recipes';
import { matchRecipes } from '../lib/matchIngredients';
import { Badge, difficultyTone } from '../components/Badge';
import { formatPeso, getBudgetLevel, getCostPerServing, getTotalCost } from '../lib/cost';
import { Link } from 'react-router-dom';
import { IconClock, IconFridge, IconSearch, IconSearchOff } from '../components/icons';
import { getIngredientVisual } from '../lib/ingredientVisuals';

const PLACEHOLDER = 'Chicken\nEgg\nPotato\nOnion\nSoy Sauce';

export function AnoMeronSaRef() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const userIngredients = useMemo(
    () =>
      text
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean),
    [text],
  );

  const matches = useMemo(() => (submitted ? matchRecipes(userIngredients, recipes) : []), [submitted, userIngredients]);

  const handleFind = () => {
    if (userIngredients.length > 0) setSubmitted(true);
  };

  return (
    <div>
      <h1 className="font-display flex items-center gap-2 text-2xl font-800 text-ink">
        <IconFridge size={24} strokeWidth={1.7} className="text-mango-dark" /> Ano Meron sa Ref?
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Ilista kung anong meron ka sa bahay — isang ingredient bawat linya (o hiwalay ng comma). Ipapakita namin kung
        anong maluluto mo.
      </p>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSubmitted(false);
        }}
        placeholder={PLACEHOLDER}
        rows={6}
        className="mt-4 w-full rounded-2xl border-2 border-cream-dark bg-white px-4 py-3 text-sm focus:border-mango focus:outline-none"
      />

      <button
        onClick={handleFind}
        disabled={userIngredients.length === 0}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-leaf px-6 py-3.5 font-display text-lg font-800 text-white shadow-md shadow-leaf/30 transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <IconSearch size={20} strokeWidth={2} /> Ano'ng Maluluto Ko?
      </button>

      {submitted && (
        <div className="mt-6">
          {matches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-cream-dark py-12 text-center text-ink-soft">
              <IconSearchOff size={36} strokeWidth={1.6} className="mx-auto text-ink-soft/60" />
              <p className="mt-2 text-sm">
                Walang tugmang recipe. Subukan ang mas karaniwang ingredients tulad ng chicken, itlog, o bawang.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-ink-soft">{matches.length} possible ulam found:</p>
              {matches.slice(0, 20).map(({ recipe, haveCount, totalCount, missing }) => {
                const totalCost = getTotalCost(recipe.ingredients);
                const { Icon, bg, text } = getIngredientVisual(recipe.mainIngredient);
                return (
                  <Link
                    key={recipe.id}
                    to={`/recipes/${recipe.id}`}
                    className="block rounded-2xl border border-cream-dark bg-white p-4 shadow-sm shadow-adobo/5 transition-transform hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bg} ${text}`}>
                          <Icon size={22} strokeWidth={1.6} />
                        </div>
                        <div>
                          <h3 className="font-display font-700 text-ink">{recipe.name}</h3>
                          <p className="text-xs font-semibold text-leaf-dark">
                            You already have {haveCount}/{totalCount} ingredients!
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-sm font-bold text-adobo">{formatPeso(totalCost)}</div>
                        <div className="text-[11px] text-ink-soft">
                          ≈ {formatPeso(getCostPerServing(recipe))}/serving
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge tone="mango">{getBudgetLevel(totalCost)}</Badge>
                      <Badge tone={difficultyTone(recipe.difficulty)}>{recipe.difficulty}</Badge>
                      <Badge tone="ink">
                        <IconClock size={12} strokeWidth={2} /> {recipe.cookingTime}m
                      </Badge>
                    </div>
                    {missing.length > 0 && (
                      <p className="mt-2 text-xs text-ink-soft">
                        <span className="font-semibold">Missing:</span> {missing.map((m) => m.name).join(', ')}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
