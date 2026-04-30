import type { Ingredient } from '../types';
import type { WeeklyMealSuggestion, MealDetail } from '../services/claudeApi';
import { MEAL_TEMPLATES, type MealTemplate } from './mealTemplates';

function scoreTemplate(template: MealTemplate, inventory: Ingredient[]): number {
  let score = 0;
  let requiredMet = 0;
  let requiredTotal = 0;

  for (const need of template.ingredients) {
    const inStock = inventory.find(
      (i) => i.name === need.name && i.quantity > 0
    );
    if (need.required) {
      requiredTotal++;
      if (inStock) {
        requiredMet++;
        score += 10;
      }
    } else if (inStock) {
      score += 3;
    }
  }

  // 必須食材が1つも揃っていない場合は候補から除外
  if (requiredTotal > 0 && requiredMet === 0) return -1;

  return score;
}

function templateToMealDetail(template: MealTemplate): MealDetail {
  return {
    name: template.name,
    description: template.description,
    cookingTime: template.cookingTime,
    ingredients: template.ingredients.map((i) => ({
      name: i.name,
      quantity: i.quantity,
      unit: i.unit,
    })),
    instructions: template.instructions,
  };
}

export function suggestMealsLocally(
  inventory: Ingredient[],
  days: number,
  startDate: string
): WeeklyMealSuggestion {
  const usedNames = new Set<string>();

  const pickBest = (
    mealType: 'breakfast' | 'lunch' | 'dinner'
  ): MealDetail => {
    const candidates = MEAL_TEMPLATES
      .filter((t) => t.mealTypes.includes(mealType) && !usedNames.has(t.name))
      .map((t) => ({ template: t, score: scoreTemplate(t, inventory) }))
      .filter((c) => c.score >= 0)
      .sort((a, b) => b.score - a.score);

    // スコア上位3位からランダムに選ぶ（毎回同じにならないよう）
    const pool = candidates.slice(0, 3);
    const picked = pool.length > 0
      ? pool[Math.floor(Math.random() * pool.length)]
      : { template: MEAL_TEMPLATES.find((t) => t.mealTypes.includes(mealType))! };

    usedNames.add(picked.template.name);
    return templateToMealDetail(picked.template);
  };

  const result: WeeklyMealSuggestion = { days: [] };

  for (let i = 0; i < days; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    const date = d.toISOString().split('T')[0];

    result.days.push({
      date,
      breakfast: pickBest('breakfast'),
      lunch: pickBest('lunch'),
      dinner: pickBest('dinner'),
    });
  }

  return result;
}
