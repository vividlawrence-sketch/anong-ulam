export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type MainIngredient =
  | 'Chicken'
  | 'Pork'
  | 'Beef'
  | 'Fish'
  | 'Seafood'
  | 'Vegetables'
  | 'Egg'
  | 'Tofu'
  | 'Ground Meat'
  | 'Noodles'
  | 'Other';

export type Meal = 'Lunch' | 'Dinner' | 'Any';

export type Category =
  | 'Ulam'
  | 'Soup'
  | 'Noodles'
  | 'Vegetable'
  | 'Seafood'
  | 'Snack'
  | 'Breakfast';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
}

export interface Recipe {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  cookingTime: number; // minutes
  servings: number;
  mainIngredient: MainIngredient;
  meal: Meal;
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[];
}

export type BudgetLevel = '₱' | '₱₱' | '₱₱₱' | '₱₱₱₱';

export type BudgetFilter = 'any' | 'under100' | '100-200' | '200-300' | '300-500' | '300plus';

export type CookingTimeFilter = 'any' | 'under30' | '30-60' | '60plus';

export const MAIN_INGREDIENTS: MainIngredient[] = [
  'Chicken',
  'Pork',
  'Beef',
  'Fish',
  'Seafood',
  'Vegetables',
  'Egg',
  'Tofu',
  'Ground Meat',
  'Noodles',
  'Other',
];
