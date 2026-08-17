import type { CookingTimeFilter } from '../types/recipe';

export function matchesCookingTime(minutes: number, filter: CookingTimeFilter): boolean {
  switch (filter) {
    case 'any':
      return true;
    case 'under30':
      return minutes < 30;
    case '30-60':
      return minutes >= 30 && minutes <= 60;
    case '60plus':
      return minutes > 60;
  }
}

export const cookingTimeLabels: Record<CookingTimeFilter, string> = {
  any: 'Any',
  under30: 'Under 30 minutes',
  '30-60': '30–60 minutes',
  '60plus': '1+ hour',
};
