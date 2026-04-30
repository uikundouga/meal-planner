import { useState, useCallback } from 'react';
import type { Ingredient, MealIngredient } from '../types';
import { storage } from '../utils/storage';

export function useInventory() {
  const [ingredients, setIngredients] = useState<Ingredient[]>(() => storage.getIngredients());

  const persist = useCallback((items: Ingredient[]) => {
    setIngredients(items);
    storage.saveIngredients(items);
  }, []);

  const addIngredient = useCallback((item: Omit<Ingredient, 'id' | 'updatedAt'>) => {
    const existing = ingredients.find(
      (i) => i.name === item.name && i.unit === item.unit
    );
    if (existing) {
      persist(
        ingredients.map((i) =>
          i.id === existing.id
            ? { ...i, quantity: i.quantity + item.quantity, updatedAt: new Date().toISOString() }
            : i
        )
      );
    } else {
      persist([
        ...ingredients,
        { ...item, id: crypto.randomUUID(), updatedAt: new Date().toISOString() },
      ]);
    }
  }, [ingredients, persist]);

  const updateIngredient = useCallback((id: string, changes: Partial<Ingredient>) => {
    persist(
      ingredients.map((i) =>
        i.id === id ? { ...i, ...changes, updatedAt: new Date().toISOString() } : i
      )
    );
  }, [ingredients, persist]);

  const removeIngredient = useCallback((id: string) => {
    persist(ingredients.filter((i) => i.id !== id));
  }, [ingredients, persist]);

  const deductIngredients = useCallback((usedItems: MealIngredient[]) => {
    const updated = ingredients.map((ing) => {
      const used = usedItems.find(
        (u) => u.name === ing.name && u.unit === ing.unit
      );
      if (!used) return ing;
      const newQty = Math.max(0, ing.quantity - used.quantity);
      return { ...ing, quantity: newQty, updatedAt: new Date().toISOString() };
    });
    persist(updated);
  }, [ingredients, persist]);

  const getMissingIngredients = useCallback((required: MealIngredient[]): MealIngredient[] => {
    return required.reduce<MealIngredient[]>((acc, req) => {
      const inStock = ingredients.find(
        (i) => i.name === req.name && i.unit === req.unit
      );
      const available = inStock?.quantity ?? 0;
      if (available < req.quantity) {
        acc.push({ ...req, quantity: req.quantity - available });
      }
      return acc;
    }, []);
  }, [ingredients]);

  return {
    ingredients,
    addIngredient,
    updateIngredient,
    removeIngredient,
    deductIngredients,
    getMissingIngredients,
  };
}
