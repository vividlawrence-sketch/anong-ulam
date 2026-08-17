import type { BudgetFilter, BudgetLevel, Ingredient, Recipe } from '../types/recipe';

export function getTotalCost(ingredients: Ingredient[]): number {
  return ingredients.reduce((sum, ing) => sum + ing.estimatedPrice, 0);
}

export function getCostPerServing(recipe: Recipe): number {
  return getTotalCost(recipe.ingredients) / recipe.servings;
}

export function getBudgetLevel(totalCost: number): BudgetLevel {
  if (totalCost < 100) return '₱';
  if (totalCost < 200) return '₱₱';
  if (totalCost < 300) return '₱₱₱';
  return '₱₱₱₱';
}

export function getBudgetLabel(level: BudgetLevel): string {
  switch (level) {
    case '₱':
      return 'Very Budget Friendly';
    case '₱₱':
      return 'Affordable';
    case '₱₱₱':
      return 'Moderate';
    case '₱₱₱₱':
      return 'More Expensive';
  }
}

export function matchesBudgetFilter(totalCost: number, filter: BudgetFilter): boolean {
  switch (filter) {
    case 'any':
      return true;
    case 'under100':
      return totalCost < 100;
    case '100-200':
      return totalCost >= 100 && totalCost <= 200;
    case '200-300':
      return totalCost > 200 && totalCost <= 300;
    case '300-500':
      return totalCost > 300 && totalCost <= 500;
    case '300plus':
      return totalCost > 300;
  }
}

export const budgetFilterLabels: Record<BudgetFilter, string> = {
  any: 'Any Budget',
  under100: 'Under ₱100',
  '100-200': '₱100–₱200',
  '200-300': '₱200–₱300',
  '300-500': '₱300–₱500',
  '300plus': '₱300+',
};

/**
 * Scales ingredient quantities and price proportionally to a target serving count.
 * Ingredients with non-numeric-friendly units (e.g. "to taste") keep their label as-is.
 */
export function scaleIngredients(ingredients: Ingredient[], fromServings: number, toServings: number): Ingredient[] {
  const factor = toServings / fromServings;
  return ingredients.map((ing) => ({
    ...ing,
    quantity: roundQuantity(ing.quantity * factor),
    estimatedPrice: Math.round(ing.estimatedPrice * factor),
  }));
}

function roundQuantity(qty: number): number {
  if (qty < 1) {
    // keep fractional precision for small quantities (e.g. 0.25 cup)
    return Math.round(qty * 100) / 100;
  }
  return Math.round(qty * 10) / 10;
}

export function formatPeso(amount: number): string {
  return `₱${Math.round(amount).toLocaleString('en-PH')}`;
}
