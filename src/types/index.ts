export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: 'vegetables' | 'meat' | 'fish' | 'dairy' | 'grains' | 'seasonings' | 'others';
  expiryDate?: string;
  updatedAt: string;
}

export interface MealIngredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Meal {
  name: string;
  description: string;
  cookingTime: number; // 分
  ingredients: MealIngredient[];
  instructions?: string;
}

export interface MealPlan {
  id: string;
  date: string;
  breakfast?: Meal;
  lunch?: Meal;
  dinner?: Meal;
  status: 'proposed' | 'confirmed';
  missingIngredients: MealIngredient[];
  createdAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
  addedAt: string;
  sourceDate?: string; // どの献立から追加されたか
}

export interface MealHistory {
  id: string;
  date: string;
  mealName: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  ingredients: MealIngredient[];
}

export type TabType = 'inventory' | 'mealplan' | 'shopping' | 'history';
