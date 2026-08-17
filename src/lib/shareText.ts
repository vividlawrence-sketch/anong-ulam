import type { Recipe } from '../types/recipe';
import { formatPeso, getTotalCost } from './cost';

export function buildRecipeText(recipe: Recipe, ingredients = recipe.ingredients, servings = recipe.servings): string {
  const total = getTotalCost(ingredients);
  const perServing = total / servings;

  const lines: string[] = [];
  lines.push(`${recipe.emoji} ${recipe.name.toUpperCase()}`);
  lines.push(recipe.description);
  lines.push('');
  lines.push(`Estimated cost: ${formatPeso(total)} total (${formatPeso(perServing)}/serving, ${servings} servings)`);
  lines.push(`Difficulty: ${recipe.difficulty} | Cooking time: ${recipe.cookingTime} mins`);
  lines.push('');
  lines.push('Ingredients:');
  ingredients.forEach((ing) => {
    lines.push(`- ${ing.quantity} ${ing.unit} ${ing.name} (${formatPeso(ing.estimatedPrice)})`);
  });
  lines.push('');
  lines.push('How to Cook:');
  recipe.instructions.forEach((step, i) => {
    lines.push(`${i + 1}. ${step}`);
  });
  lines.push('');
  lines.push('Estimated Philippine market price only. Actual prices may vary.');
  lines.push('— via Anong Ulam?');
  return lines.join('\n');
}
