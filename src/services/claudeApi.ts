import type { Ingredient, MealHistory } from '../types';

export interface MealSuggestion {
  breakfast: {
    name: string;
    description: string;
    cookingTime: number;
    ingredients: { name: string; quantity: number; unit: string }[];
    instructions: string;
  };
  lunch: {
    name: string;
    description: string;
    cookingTime: number;
    ingredients: { name: string; quantity: number; unit: string }[];
    instructions: string;
  };
  dinner: {
    name: string;
    description: string;
    cookingTime: number;
    ingredients: { name: string; quantity: number; unit: string }[];
    instructions: string;
  };
}

export async function suggestMeals(
  apiKey: string,
  inventory: Ingredient[],
  history: MealHistory[],
  date: string
): Promise<MealSuggestion> {
  const inventorySummary = inventory
    .filter((i) => i.quantity > 0)
    .map((i) => `${i.name}: ${i.quantity}${i.unit}`)
    .join('\n');

  const recentMeals = history
    .slice(-14)
    .map((h) => `${h.date} ${h.mealType === 'breakfast' ? '朝食' : h.mealType === 'lunch' ? '昼食' : '夕食'}: ${h.mealName}`)
    .join('\n');

  const prompt = `あなたは家庭料理の献立アドバイザーです。2人分の料理の献立を提案してください。

【現在の食材在庫】
${inventorySummary || '在庫なし'}

【最近の献立履歴（同じ料理が続かないよう参考にしてください）】
${recentMeals || '履歴なし'}

【条件】
- 対象日: ${date}
- 2人分の料理
- 朝食・昼食・夕食の3食分を提案
- 在庫食材をなるべく活用する
- 栄養バランスを考慮
- 最近の履歴と重複しない
- 調理時間は現実的な時間で設定

以下のJSON形式で返答してください（他のテキストは不要）:
{
  "breakfast": {
    "name": "料理名",
    "description": "説明（1〜2文）",
    "cookingTime": 調理時間（分）,
    "ingredients": [
      {"name": "食材名", "quantity": 数量, "unit": "単位"}
    ],
    "instructions": "調理手順（簡潔に）"
  },
  "lunch": {
    "name": "料理名",
    "description": "説明（1〜2文）",
    "cookingTime": 調理時間（分）,
    "ingredients": [
      {"name": "食材名", "quantity": 数量, "unit": "単位"}
    ],
    "instructions": "調理手順（簡潔に）"
  },
  "dinner": {
    "name": "料理名",
    "description": "説明（1〜2文）",
    "cookingTime": 調理時間（分）,
    "ingredients": [
      {"name": "食材名", "quantity": 数量, "unit": "単位"}
    ],
    "instructions": "調理手順（簡潔に）"
  }
}`;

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
      max_tokens: 2000,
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

  return JSON.parse(jsonMatch[0]) as MealSuggestion;
}
