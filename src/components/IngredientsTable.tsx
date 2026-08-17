import type { Ingredient } from '../types/recipe';
import { formatPeso } from '../lib/cost';

export function IngredientsTable({ ingredients }: { ingredients: Ingredient[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-cream-dark">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-cream-dark/60 text-left text-ink-soft">
            <th className="px-3 py-2 font-semibold">Ingredient</th>
            <th className="px-3 py-2 text-right font-semibold">Amount</th>
            <th className="px-3 py-2 text-right font-semibold">Est. Price</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map((ing) => (
            <tr key={ing.name} className="border-t border-cream-dark">
              <td className="px-3 py-2">{ing.name}</td>
              <td className="px-3 py-2 text-right text-ink-soft">
                {ing.quantity} {ing.unit}
              </td>
              <td className="px-3 py-2 text-right font-medium">{formatPeso(ing.estimatedPrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
