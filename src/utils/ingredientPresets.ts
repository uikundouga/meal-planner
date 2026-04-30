import type { Ingredient } from '../types';

type Category = Ingredient['category'];

interface IngredientPreset {
  name: string;
  unit: string;
  category: Category;
}

export const INGREDIENT_PRESETS: IngredientPreset[] = [
  // 野菜
  { name: '玉ねぎ', unit: '個', category: 'vegetables' },
  { name: 'にんじん', unit: '本', category: 'vegetables' },
  { name: 'じゃがいも', unit: '個', category: 'vegetables' },
  { name: 'キャベツ', unit: '個', category: 'vegetables' },
  { name: 'レタス', unit: '個', category: 'vegetables' },
  { name: 'トマト', unit: '個', category: 'vegetables' },
  { name: 'きゅうり', unit: '本', category: 'vegetables' },
  { name: 'なす', unit: '本', category: 'vegetables' },
  { name: 'ピーマン', unit: '個', category: 'vegetables' },
  { name: 'ほうれん草', unit: '束', category: 'vegetables' },
  { name: 'もやし', unit: '袋', category: 'vegetables' },
  { name: 'ブロッコリー', unit: '個', category: 'vegetables' },
  { name: '白菜', unit: '個', category: 'vegetables' },
  { name: '長ねぎ', unit: '本', category: 'vegetables' },
  { name: 'しいたけ', unit: '個', category: 'vegetables' },
  { name: 'えのき', unit: '袋', category: 'vegetables' },
  { name: 'しめじ', unit: '袋', category: 'vegetables' },
  { name: 'ごぼう', unit: '本', category: 'vegetables' },
  { name: 'れんこん', unit: '個', category: 'vegetables' },
  { name: '大根', unit: '本', category: 'vegetables' },
  { name: 'かぼちゃ', unit: '個', category: 'vegetables' },
  { name: 'ズッキーニ', unit: '本', category: 'vegetables' },
  { name: 'アスパラガス', unit: '束', category: 'vegetables' },
  { name: 'セロリ', unit: '本', category: 'vegetables' },
  { name: 'にんにく', unit: '個', category: 'vegetables' },
  { name: '生姜', unit: 'g', category: 'vegetables' },
  { name: '小松菜', unit: '束', category: 'vegetables' },
  { name: 'チンゲン菜', unit: '株', category: 'vegetables' },
  { name: '水菜', unit: '袋', category: 'vegetables' },
  { name: 'パプリカ', unit: '個', category: 'vegetables' },
  // 肉類
  { name: '鶏むね肉', unit: 'g', category: 'meat' },
  { name: '鶏もも肉', unit: 'g', category: 'meat' },
  { name: '鶏ひき肉', unit: 'g', category: 'meat' },
  { name: '豚バラ肉', unit: 'g', category: 'meat' },
  { name: '豚ロース', unit: 'g', category: 'meat' },
  { name: '豚こま切れ', unit: 'g', category: 'meat' },
  { name: '豚ひき肉', unit: 'g', category: 'meat' },
  { name: '牛こま切れ', unit: 'g', category: 'meat' },
  { name: '牛ひき肉', unit: 'g', category: 'meat' },
  { name: '合いびき肉', unit: 'g', category: 'meat' },
  { name: 'ベーコン', unit: '枚', category: 'meat' },
  { name: 'ウインナー', unit: '本', category: 'meat' },
  // 魚介類
  { name: '鮭', unit: '切れ', category: 'fish' },
  { name: 'サバ', unit: '切れ', category: 'fish' },
  { name: 'アジ', unit: '尾', category: 'fish' },
  { name: 'マグロ', unit: 'g', category: 'fish' },
  { name: 'えび', unit: 'g', category: 'fish' },
  { name: 'いか', unit: '杯', category: 'fish' },
  { name: 'あさり', unit: 'g', category: 'fish' },
  { name: 'ツナ缶', unit: '缶', category: 'fish' },
  { name: 'しらす', unit: 'g', category: 'fish' },
  { name: 'たら', unit: '切れ', category: 'fish' },
  // 乳製品・卵
  { name: '卵', unit: '個', category: 'dairy' },
  { name: '牛乳', unit: 'ml', category: 'dairy' },
  { name: 'バター', unit: 'g', category: 'dairy' },
  { name: '生クリーム', unit: 'ml', category: 'dairy' },
  { name: 'チーズ', unit: 'g', category: 'dairy' },
  { name: 'ヨーグルト', unit: 'g', category: 'dairy' },
  { name: '豆腐', unit: '丁', category: 'dairy' },
  { name: '納豆', unit: 'パック', category: 'dairy' },
  // 穀物・麺類
  { name: '米', unit: '合', category: 'grains' },
  { name: 'パスタ', unit: 'g', category: 'grains' },
  { name: 'うどん', unit: '玉', category: 'grains' },
  { name: 'そば', unit: '束', category: 'grains' },
  { name: 'ラーメン', unit: '袋', category: 'grains' },
  { name: '食パン', unit: '枚', category: 'grains' },
  { name: '小麦粉', unit: 'g', category: 'grains' },
  { name: '片栗粉', unit: 'g', category: 'grains' },
  // 調味料
  { name: '醤油', unit: 'ml', category: 'seasonings' },
  { name: 'みりん', unit: 'ml', category: 'seasonings' },
  { name: '酒', unit: 'ml', category: 'seasonings' },
  { name: '砂糖', unit: 'g', category: 'seasonings' },
  { name: '塩', unit: 'g', category: 'seasonings' },
  { name: '酢', unit: 'ml', category: 'seasonings' },
  { name: 'ごま油', unit: 'ml', category: 'seasonings' },
  { name: 'オリーブオイル', unit: 'ml', category: 'seasonings' },
  { name: 'マヨネーズ', unit: 'g', category: 'seasonings' },
  { name: 'ケチャップ', unit: 'g', category: 'seasonings' },
  { name: '味噌', unit: 'g', category: 'seasonings' },
  { name: 'めんつゆ', unit: 'ml', category: 'seasonings' },
  { name: 'ポン酢', unit: 'ml', category: 'seasonings' },
  { name: 'コンソメ', unit: '個', category: 'seasonings' },
  { name: '鶏がらスープの素', unit: 'g', category: 'seasonings' },
  { name: 'だしの素', unit: 'g', category: 'seasonings' },
];

export function suggestIngredients(input: string, existing: string[]): IngredientPreset[] {
  if (!input.trim()) return [];
  const lower = input.toLowerCase();
  const presetNames = new Set(INGREDIENT_PRESETS.map((p) => p.name));

  // 既存の在庫からもサジェスト（プリセットにないもの）
  const existingPresets: IngredientPreset[] = existing
    .filter((name) => !presetNames.has(name) && name.includes(input))
    .map((name) => ({ name, unit: 'g', category: 'others' as Category }));

  const presets = INGREDIENT_PRESETS.filter((p) =>
    p.name.includes(input) || p.name.toLowerCase().includes(lower)
  );

  return [...presets, ...existingPresets].slice(0, 8);
}

export function detectCategory(name: string): Category {
  const preset = INGREDIENT_PRESETS.find((p) => p.name === name);
  if (preset) return preset.category;

  if (/肉|ベーコン|ウインナー|ソーセージ|ハム|鶏|豚|牛|羊/.test(name)) return 'meat';
  if (/魚|鮭|サバ|アジ|マグロ|えび|イカ|貝|ツナ|しらす|たら|ぶり|カツオ/.test(name)) return 'fish';
  if (/卵|牛乳|バター|チーズ|クリーム|豆腐|納豆|ヨーグルト|豆乳/.test(name)) return 'dairy';
  if (/米|パスタ|うどん|そば|ラーメン|パン|粉|麺|ご飯/.test(name)) return 'grains';
  if (/醤油|みりん|砂糖|塩|酢|油|マヨ|ケチャ|味噌|だし|スープ|ソース|酒|酒/.test(name)) return 'seasonings';
  if (/野菜|キャベツ|たまねぎ|にんじん|じゃがいも|トマト|きゅうり|なす|ピーマン|ほうれん|もやし|ブロッコリー|白菜|ねぎ|きのこ|しいたけ|えのき|しめじ|ごぼう|れんこん|大根|かぼちゃ|にんにく|生姜/.test(name)) return 'vegetables';
  return 'others';
}

export function detectUnit(name: string): string {
  const preset = INGREDIENT_PRESETS.find((p) => p.name === name);
  return preset?.unit ?? 'g';
}
