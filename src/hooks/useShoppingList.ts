import { useState, useCallback } from 'react';
import type { ShoppingItem, MealIngredient } from '../types';
import { storage } from '../utils/storage';

export function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(() => storage.getShoppingList());

  const persist = useCallback((list: ShoppingItem[]) => {
    setItems(list);
    storage.saveShoppingList(list);
  }, []);

  const addItems = useCallback((ingredients: MealIngredient[], sourceDate?: string) => {
    const newItems: ShoppingItem[] = ingredients.map((ing) => ({
      id: crypto.randomUUID(),
      name: ing.name,
      quantity: ing.quantity,
      unit: ing.unit,
      checked: false,
      addedAt: new Date().toISOString(),
      sourceDate,
    }));
    persist([...items, ...newItems]);
  }, [items, persist]);

  const addItem = useCallback((name: string, quantity: number, unit: string) => {
    const newItem: ShoppingItem = {
      id: crypto.randomUUID(),
      name,
      quantity,
      unit,
      checked: false,
      addedAt: new Date().toISOString(),
    };
    persist([...items, newItem]);
  }, [items, persist]);

  const toggleItem = useCallback((id: string) => {
    persist(items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));
  }, [items, persist]);

  const removeItem = useCallback((id: string) => {
    persist(items.filter((i) => i.id !== id));
  }, [items, persist]);

  const clearChecked = useCallback(() => {
    persist(items.filter((i) => !i.checked));
  }, [items, persist]);

  return { items, addItems, addItem, toggleItem, removeItem, clearChecked };
}
