import type { Ingredient, MealHistory } from '../types';

export interface MealDetail {
  name: string;
  description: string;
  cookingTime: number;
  ingredients: { name: string; quantity: number; unit: string }[];
  instructions: string;
}

export interface DailyMeal {
  date: string;
  breakfast: MealDetail;
  lunch: MealDetail;
  dinner: MealDetail;
}

export interface WeeklyMealSuggestion {
  days: DailyMeal[];
}

// 後方互換性のために残す
export type MealSuggestion = {
  breakfast: MealDetail;
  lunch: MealDetail;
  dinner: MealDetail;
};

export async function suggestWeeklyMeals(
  apiKey: string,
  inventory: Ingredient[],
  history: MealHistory[],
  startDate: string,
  days: number = 7
): Promise<WeeklyMealSuggestion> {
  const inventorySummary = inventory
    .filter((i) => i.quantity > 0)
    .map((i) => `${i.name}: ${i.quantity}${i.unit}`)
    .join('\n');

  const recentMeals = history
    .slice(-21)
    .map((h) => `${h.date} ${h.mealType === 'breakfast' ? '朝食' : h.mealType === 'lunch' ? '昼食' : '夕食'}: ${h.mealName}`)
    .join('\n');

  // 日付リストを生成
  const dateList = Array.from({ length: days }, (_, i) => {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const prompt = `あなたは家庭料理の献立アドバイザーです。2人分の料理の${days}日分の献立を提案してください。

【現在の食材在庫】
${inventorySummary || '在庫なし'}

【最近の献立履歴（同じ料理が続かないよう参考にしてください）】
${recentMeals || '履歴なし'}

【条件】
- 開始日: ${startDate}
- 日付一覧: ${dateList.join(', ')}
- 2人分の料理
- 朝食・昼食・夕食の3食分を各日提案
- 在庫食材をなるべく活用する
- 栄養バランスを考慮
- 最近の履歴と重複しない
- 調理時間は現実的な時間で設定
- 週全体で食材が無駄なく使えるよう考慮

以下のJSON形式のみで返答してください（他のテキストは不要）:
{
  "days": [
    {
      "date": "${dateList[0]}",
      "breakfast": {
        "name": "料理名",
        "description": "説明（1〜2文）",
        "cookingTime": 調理時間（分）,
        "ingredients": [{"name": "食材名", "quantity": 数量, "unit": "単位"}],
        "instructions": "調理手順（簡潔に）"
      },
      "lunch": { "name": "", "description": "", "cookingTime": 0, "ingredients": [], "instructions": "" },
      "dinner": { "name": "", "description": "", "cookingTime": 0, "ingredients": [], "instructions": "" }
    }
  ]
}
上記の構造で${days}日分（${dateList.join(', ')}）を必ず全部含めてください。`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8000,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } }).error?.message ?? `API error: ${response.status}`);
  }

  const data = await response.json() as {
    content: Array<{ type: string; text: string }>;
  };
  const text = data.content[0]?.text ?? '';

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('APIのレスポンスからJSONを取得できませんでした');

  return JSON.parse(jsonMatch[0]) as WeeklyMealSuggestion;
}

// 1日分（後方互換性）
export async function suggestMeals(
  apiKey: string,
  inventory: Ingredient[],
  history: MealHistory[],
  date: string
): Promise<MealSuggestion> {
  const result = await suggestWeeklyMeals(apiKey, inventory, history, date, 1);
  const day = result.days[0];
  return { breakfast: day.breakfast, lunch: day.lunch, dinner: day.dinner };
}
