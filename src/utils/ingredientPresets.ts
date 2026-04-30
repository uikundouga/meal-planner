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

// ひらがな読み → 食材名に含まれる文字列のマッピング
const READING_MAP: [string, string][] = [
  ['とり', '鶏'], ['にわとり', '鶏'], ['ちきん', '鶏'],
  ['ぶた', '豚'], ['ぽーく', '豚'],
  ['ぎゅう', '牛'], ['びーふ', '牛'],
  ['たまご', '卵'], ['えっぐ', '卵'],
  ['たまねぎ', '玉ねぎ'], ['おにおん', '玉ねぎ'],
  ['にんじん', 'にんじん'],
  ['じゃがいも', 'じゃがいも'], ['じゃが', 'じゃがいも'],
  ['だいこん', '大根'],
  ['はくさい', '白菜'],
  ['ほうれんそう', 'ほうれん草'],
  ['こまつな', '小松菜'],
  ['ちんげんさい', 'チンゲン菜'],
  ['みずな', '水菜'],
  ['かぼちゃ', 'かぼちゃ'],
  ['なす', 'なす'],
  ['きゅうり', 'きゅうり'],
  ['ぴーまん', 'ピーマン'],
  ['ぱぷりか', 'パプリカ'],
  ['ぶろっこりー', 'ブロッコリー'],
  ['あすぱら', 'アスパラ'],
  ['ずっきーに', 'ズッキーニ'],
  ['ごぼう', 'ごぼう'],
  ['れんこん', 'れんこん'],
  ['しょうが', '生姜'], ['じんじゃー', '生姜'],
  ['にんにく', 'にんにく'], ['がーりっく', 'にんにく'],
  ['ながねぎ', '長ねぎ'], ['ねぎ', 'ねぎ'],
  ['しいたけ', 'しいたけ'], ['えのき', 'えのき'], ['しめじ', 'しめじ'],
  ['もやし', 'もやし'],
  ['さけ', '鮭'], ['さーもん', '鮭'],
  ['さば', 'サバ'],
  ['まぐろ', 'マグロ'],
  ['えび', 'えび'], ['しゅりんぷ', 'えび'],
  ['いか', 'いか'],
  ['あさり', 'あさり'],
  ['つな', 'ツナ'],
  ['とうふ', '豆腐'],
  ['なっとう', '納豆'],
  ['ぎゅうにゅう', '牛乳'], ['みるく', '牛乳'],
  ['ばたー', 'バター'],
  ['ちーず', 'チーズ'],
  ['よーぐると', 'ヨーグルト'],
  ['こめ', '米'], ['ごはん', '米'],
  ['ぱすた', 'パスタ'],
  ['うどん', 'うどん'],
  ['そば', 'そば'],
  ['らーめん', 'ラーメン'],
  ['しょくぱん', '食パン'], ['ぱん', 'パン'],
  ['しょうゆ', '醤油'],
  ['みりん', 'みりん'],
  ['みそ', '味噌'],
  ['さとう', '砂糖'],
  ['しお', '塩'],
  ['す', '酢'],
  ['ごまあぶら', 'ごま油'],
  ['おりーぶおいる', 'オリーブオイル'],
  ['まよねーず', 'マヨネーズ'], ['まよ', 'マヨネーズ'],
  ['けちゃっぷ', 'ケチャップ'],
  ['めんつゆ', 'めんつゆ'],
  ['ぽんず', 'ポン酢'],
  ['べーこん', 'ベーコン'],
  ['うぃんなー', 'ウインナー'], ['ういんなー', 'ウインナー'],
];

function expandInput(input: string): string[] {
  const targets = [input];
  for (const [kana, kanji] of READING_MAP) {
    if (kana.startsWith(input) || kana.includes(input)) {
      targets.push(kanji);
    }
  }
  return [...new Set(targets)];
}

export function suggestIngredients(input: string, existing: string[]): IngredientPreset[] {
  if (!input.trim()) return [];
  const lower = input.toLowerCase();
  const expanded = expandInput(lower);
  const presetNames = new Set(INGREDIENT_PRESETS.map((p) => p.name));

  const existingPresets: IngredientPreset[] = existing
    .filter((name) => !presetNames.has(name) && expanded.some((t) => name.includes(t)))
    .map((name) => ({ name, unit: 'g', category: 'others' as Category }));

  const presets = INGREDIENT_PRESETS.filter((p) =>
    expanded.some((t) => p.name.includes(t) || p.name.toLowerCase().includes(t))
  );

  return [...presets, ...existingPresets].slice(0, 8);
}

export function detectCategory(name: string): Category {
  const preset = INGREDIENT_PRESETS.find((p) => p.name === name);
  if (preset) return preset.category;

  if (/肉|ベーコン|ウインナー|ソーセージ|ハム|サラミ|ジャーキー|鶏|とり|チキン|豚|ぶた|ポーク|牛|ぎゅう|ビーフ|羊|ラム|ひき肉|バラ|ロース|もも|むね|ささみ|手羽/.test(name)) return 'meat';
  if (/魚|さかな|鮭|サーモン|サバ|さば|アジ|あじ|マグロ|まぐろ|カツオ|かつお|ぶり|ブリ|たら|タラ|さんま|サンマ|いわし|イワシ|鯛|たい|タイ|えび|エビ|海老|いか|イカ|烏賊|貝|かい|あさり|しじみ|ホタテ|ほたて|ツナ|しらす|ちりめん|かに|カニ|蟹|タコ|たこ/.test(name)) return 'fish';
  if (/卵|たまご|牛乳|ミルク|バター|チーズ|クリーム|豆腐|とうふ|納豆|ヨーグルト|豆乳|生クリーム|モッツァレラ|カマンベール|スライスチーズ/.test(name)) return 'dairy';
  if (/米|こめ|ご飯|ごはん|パスタ|スパゲッティ|マカロニ|うどん|そば|ラーメン|そうめん|冷麺|パン|食パン|バゲット|粉|小麦粉|片栗粉|強力粉|薄力粉|麺|ビーフン|フォー|春雨|餅|もち|もやし焼きそば用/.test(name)) return 'grains';
  if (/醤油|しょうゆ|みりん|砂糖|塩|酢|油|オイル|マヨネーズ|マヨ|ケチャップ|ケチャ|味噌|みそ|だし|出汁|スープの素|コンソメ|ブイヨン|ソース|ドレッシング|酒|料理酒|みりん風|ポン酢|めんつゆ|ウスターソース|オイスターソース|豆板醤|甜麺醤|ごま油|ラー油|バルサミコ|ハチミツ|蜂蜜|胡椒|こしょう|スパイス|カレー粉|七味|わさび|からし|マスタード|ナンプラー/.test(name)) return 'seasonings';
  if (/野菜|キャベツ|玉ねぎ|たまねぎ|にんじん|人参|じゃがいも|トマト|きゅうり|なす|ナス|ピーマン|パプリカ|ほうれん草|ほうれんそう|もやし|ブロッコリー|白菜|はくさい|ねぎ|ネギ|長ねぎ|きのこ|しいたけ|えのき|しめじ|まいたけ|ごぼう|れんこん|大根|だいこん|かぼちゃ|にんにく|生姜|しょうが|アスパラ|ズッキーニ|セロリ|小松菜|チンゲン菜|水菜|春菊|三つ葉|バジル|パセリ|ミント|レタス|サニーレタス|ルッコラ|豆苗|さつまいも|里芋|山芋|長芋|ゴーヤ|オクラ|枝豆|とうもろこし|そら豆|スナップえんどう/.test(name)) return 'vegetables';
  return 'others';
}

export function detectUnit(name: string): string {
  const preset = INGREDIENT_PRESETS.find((p) => p.name === name);
  return preset?.unit ?? 'g';
}
