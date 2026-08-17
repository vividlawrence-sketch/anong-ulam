import type { ComponentType } from 'react';
import type { MainIngredient } from '../types/recipe';
import {
  IconCube,
  IconDrumstick,
  IconEgg,
  IconFish,
  IconLeaf,
  IconNoodleBowl,
  IconPatty,
  IconPlate,
  IconPorkChop,
  IconShell,
  IconSteak,
  type IconProps,
} from '../components/icons';

interface IngredientVisual {
  Icon: ComponentType<IconProps>;
  bg: string;
  text: string;
}

const VISUALS: Record<MainIngredient, IngredientVisual> = {
  Chicken: { Icon: IconDrumstick, bg: 'bg-mango/15', text: 'text-mango-dark' },
  Pork: { Icon: IconPorkChop, bg: 'bg-tomato/12', text: 'text-tomato-dark' },
  Beef: { Icon: IconSteak, bg: 'bg-adobo/12', text: 'text-adobo' },
  Fish: { Icon: IconFish, bg: 'bg-mango/12', text: 'text-mango-dark' },
  Seafood: { Icon: IconShell, bg: 'bg-tomato/12', text: 'text-tomato-dark' },
  Vegetables: { Icon: IconLeaf, bg: 'bg-leaf/15', text: 'text-leaf-dark' },
  Egg: { Icon: IconEgg, bg: 'bg-mango/15', text: 'text-mango-dark' },
  Tofu: { Icon: IconCube, bg: 'bg-leaf/12', text: 'text-leaf-dark' },
  'Ground Meat': { Icon: IconPatty, bg: 'bg-adobo/12', text: 'text-adobo' },
  Noodles: { Icon: IconNoodleBowl, bg: 'bg-mango/12', text: 'text-mango-dark' },
  Other: { Icon: IconPlate, bg: 'bg-ink/8', text: 'text-ink' },
};

export function getIngredientVisual(mainIngredient: MainIngredient): IngredientVisual {
  return VISUALS[mainIngredient] ?? VISUALS.Other;
}
