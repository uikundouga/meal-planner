export const UNITS = [
  'g', 'kg', 'ml', 'L',
  '個', '本', '枚', '袋', 'パック', '缶', '束',
  '合', '玉', '株', '丁', '切れ', '尾', '杯',
  '大さじ', '小さじ',
] as const;

export type Unit = typeof UNITS[number];
