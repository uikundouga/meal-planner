import { useState, useCallback } from 'react';
import type { MealPlan, MealIngredient, MealHistory, Meal } from '../types';
import { storage } from '../utils/storage';

export function useMealPlan() {
  const [mealPlans, setMealPlans] = useState<MealPlan[]>(() => storage.getMealPlans());
  const [history, setHistory] = useState<MealHistory[]>(() => storage.getMealHistory());

  const persistPlans = useCallback((plans: MealPlan[]) => {
    setMealPlans(plans);
    storage.saveMealPlans(plans);
  }, []);

  const persistHistory = useCallback((items: MealHistory[]) => {
    setHistory(items);
    storage.saveMealHistory(items);
  }, []);

  const addMealPlan = useCallback((plan: Omit<MealPlan, 'id' | 'createdAt'>) => {
    const newPlan: MealPlan = {
      ...plan,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const updated = [
      ...mealPlans.filter((p) => p.date !== plan.date),
      newPlan,
    ];
    persistPlans(updated);
    return newPlan;
  }, [mealPlans, persistPlans]);

  const confirmMealPlan = useCallback(
    (
      planId: string,
      deductFn: (items: MealIngredient[]) => void,
      addShoppingFn: (items: MealIngredient[], date: string) => void
    ) => {
      const plan = mealPlans.find((p) => p.id === planId);
      if (!plan) return;

      // 全食材を収集
      const allIngredients: MealIngredient[] = [
        ...(plan.breakfast?.ingredients ?? []),
        ...(plan.lunch?.ingredients ?? []),
        ...(plan.dinner?.ingredients ?? []),
      ];

      deductFn(allIngredients);
      if (plan.missingIngredients.length > 0) {
        addShoppingFn(plan.missingIngredients, plan.date);
      }

      // 履歴に追加
      const newHistoryEntries: MealHistory[] = [];
      const addToHistory = (meal: Meal | undefined, mealType: 'breakfast' | 'lunch' | 'dinner') => {
        if (!meal) return;
        newHistoryEntries.push({
          id: crypto.randomUUID(),
          date: plan.date,
          mealName: meal.name,
          mealType,
          ingredients: meal.ingredients,
        });
      };
      addToHistory(plan.breakfast, 'breakfast');
      addToHistory(plan.lunch, 'lunch');
      addToHistory(plan.dinner, 'dinner');

      persistHistory([...history, ...newHistoryEntries]);
      persistPlans(
        mealPlans.map((p) => (p.id === planId ? { ...p, status: 'confirmed' } : p))
      );
    },
    [mealPlans, history, persistPlans, persistHistory]
  );

  const deleteMealPlan = useCallback((planId: string) => {
    persistPlans(mealPlans.filter((p) => p.id !== planId));
  }, [mealPlans, persistPlans]);

  return { mealPlans, history, addMealPlan, confirmMealPlan, deleteMealPlan };
}
