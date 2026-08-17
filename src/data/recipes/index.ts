import type { Recipe } from '../../types/recipe';
import { chickenRecipes } from './chicken';
import { porkRecipes } from './pork';
import { beefRecipes } from './beef';
import { fishRecipes } from './fish';
import { seafoodRecipes } from './seafood';
import { vegetableRecipes } from './vegetables';
import { eggRecipes } from './eggs';
import { tofuRecipes } from './tofu';
import { groundMeatRecipes } from './groundMeat';
import { noodleRecipes } from './noodles';
import { pantryRecipes } from './pantry';

export const recipes: Recipe[] = [
  ...chickenRecipes,
  ...porkRecipes,
  ...beefRecipes,
  ...fishRecipes,
  ...seafoodRecipes,
  ...vegetableRecipes,
  ...eggRecipes,
  ...tofuRecipes,
  ...groundMeatRecipes,
  ...noodleRecipes,
  ...pantryRecipes,
];

export function getRecipeById(id: string): Recipe | undefined {
  return recipes.find((r) => r.id === id);
}
