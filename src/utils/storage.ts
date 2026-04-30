import type { Ingredient, MealPlan, ShoppingItem, MealHistory } from '../types';

const KEYS = {
  INGREDIENTS: 'meal-planner-ingredients',
  MEAL_PLANS: 'meal-planner-plans',
  SHOPPING_LIST: 'meal-planner-shopping',
  MEAL_HISTORY: 'meal-planner-history',
  API_KEY: 'meal-planner-api-key',
} as const;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getIngredients: (): Ingredient[] => load(KEYS.INGREDIENTS, []),
  saveIngredients: (items: Ingredient[]) => save(KEYS.INGREDIENTS, items),

  getMealPlans: (): MealPlan[] => load(KEYS.MEAL_PLANS, []),
  saveMealPlans: (plans: MealPlan[]) => save(KEYS.MEAL_PLANS, plans),

  getShoppingList: (): ShoppingItem[] => load(KEYS.SHOPPING_LIST, []),
  saveShoppingList: (items: ShoppingItem[]) => save(KEYS.SHOPPING_LIST, items),

  getMealHistory: (): MealHistory[] => load(KEYS.MEAL_HISTORY, []),
  saveMealHistory: (history: MealHistory[]) => save(KEYS.MEAL_HISTORY, history),

  getApiKey: (): string => load(KEYS.API_KEY, ''),
  saveApiKey: (key: string) => save(KEYS.API_KEY, key),
};
