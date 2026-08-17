import type { Ingredient, Recipe } from '../types/recipe';

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

// Strip common prep/parenthetical notes so "garlic" matches "Garlic, minced" or "Garlic (crushed)".
function coreName(s: string): string {
  return normalize(s)
    .replace(/\([^)]*\)/g, '')
    .split(',')[0]
    .trim();
}

function ingredientMatches(userIng: string, recipeIngName: string): boolean {
  const u = coreName(userIng);
  const r = coreName(recipeIngName);
  if (!u) return false;
  return r.includes(u) || u.includes(r);
}

export interface RecipeMatch {
  recipe: Recipe;
  haveCount: number;
  totalCount: number;
  missing: Ingredient[];
}

export function matchRecipes(userIngredients: string[], recipes: Recipe[]): RecipeMatch[] {
  const cleaned = userIngredients.map((i) => i.trim()).filter(Boolean);
  if (cleaned.length === 0) return [];

  const matches: RecipeMatch[] = recipes.map((recipe) => {
    const missing: Ingredient[] = [];
    let haveCount = 0;
    for (const ing of recipe.ingredients) {
      const found = cleaned.some((userIng) => ingredientMatches(userIng, ing.name));
      if (found) {
        haveCount += 1;
      } else {
        missing.push(ing);
      }
    }
    return { recipe, haveCount, totalCount: recipe.ingredients.length, missing };
  });

  return matches
    .filter((m) => m.haveCount > 0)
    .sort((a, b) => {
      if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
      return b.haveCount - a.haveCount;
    });
}
