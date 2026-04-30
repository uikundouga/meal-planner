import { useState, useRef, useEffect } from 'react';
import type { Ingredient } from '../types';
import { suggestIngredients, detectCategory, detectUnit } from '../utils/ingredientPresets';

type Category = Ingredient['category'];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'vegetables', label: '野菜' },
  { value: 'meat', label: '肉類' },
  { value: 'fish', label: '魚介類' },
  { value: 'dairy', label: '乳製品・卵' },
  { value: 'grains', label: '穀物・麺類' },
  { value: 'seasonings', label: '調味料' },
  { value: 'others', label: 'その他' },
];

const CATEGORY_COLORS: Record<Category, string> = {
  vegetables: '#4caf50',
  meat: '#f44336',
  fish: '#2196f3',
  dairy: '#ff9800',
  grains: '#9c6b00',
  seasonings: '#9c27b0',
  others: '#607d8b',
};

const UNITS = ['g', 'kg', 'ml', 'L', '個', '本', '枚', '袋', 'パック', '缶', '束', '合', '玉', '株', '丁', '切れ', '尾', '杯', '枚', '大さじ', '小さじ'];

interface Props {
  ingredients: Ingredient[];
  onAdd: (item: Omit<Ingredient, 'id' | 'updatedAt'>) => void;
  onUpdate: (id: string, changes: Partial<Ingredient>) => void;
  onRemove: (id: string) => void;
}

export function InventoryTab({ ingredients, onAdd, onUpdate, onRemove }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    quantity: '',
    unit: 'g',
    category: 'vegetables' as Category,
    expiryDate: '',
  });
  const [suggestions, setSuggestions] = useState<ReturnType<typeof suggestIngredients>>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState('');
  const [filterCat, setFilterCat] = useState<Category | 'all'>('all');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const suggestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (suggestRef.current && !suggestRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleNameChange = (value: string) => {
    setForm((f) => ({ ...f, name: value }));
    const existingNames = ingredients.map((i) => i.name);
    const results = suggestIngredients(value, existingNames);
    setSuggestions(results);
    setShowSuggestions(results.length > 0 && value.length > 0);
  };

  const handleSelectSuggestion = (preset: ReturnType<typeof suggestIngredients>[0]) => {
    setForm((f) => ({
      ...f,
      name: preset.name,
      unit: preset.unit,
      category: preset.category,
    }));
    setShowSuggestions(false);
    // 数量入力欄にフォーカス
    setTimeout(() => {
      const el = document.getElementById('qty-input');
      el?.focus();
    }, 50);
  };

  const handleNameBlur = (name: string) => {
    // サジェストで選ばなかった場合も自動判定
    setForm((f) => ({
      ...f,
      category: detectCategory(name),
      unit: f.unit === 'g' ? detectUnit(name) : f.unit,
    }));
  };

  const handleAdd = () => {
    if (!form.name.trim() || !form.quantity) return;
    onAdd({
      name: form.name.trim(),
      quantity: parseFloat(form.quantity),
      unit: form.unit,
      category: form.category,
      expiryDate: form.expiryDate || undefined,
    });
    setForm({ name: '', quantity: '', unit: 'g', category: 'vegetables', expiryDate: '' });
    setShowForm(false);
    setSuggestions([]);
  };

  const handleEditQty = (id: string, qty: number) => {
    onUpdate(id, { quantity: qty });
    setEditingId(null);
  };

  const filtered = filterCat === 'all' ? ingredients : ingredients.filter((i) => i.category === filterCat);
  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'ja'));

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>食材在庫</h2>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setSuggestions([]); }}>
          {showForm ? '✕ 閉じる' : '＋ 追加'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          {/* 食材名 + サジェスト */}
          <div className="form-row" style={{ position: 'relative' }} ref={suggestRef}>
            <label>食材名</label>
            <input
              ref={nameInputRef}
              type="text"
              placeholder="例: 鶏むね肉"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              onBlur={(e) => handleNameBlur(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              autoComplete="off"
            />
            {showSuggestions && (
              <ul className="suggest-list">
                {suggestions.map((s) => (
                  <li
                    key={s.name}
                    onMouseDown={() => handleSelectSuggestion(s)}
                  >
                    <span
                      className="suggest-dot"
                      style={{ backgroundColor: CATEGORY_COLORS[s.category] }}
                    />
                    <span className="suggest-name">{s.name}</span>
                    <span className="suggest-unit">{s.unit}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 数量 + 単位 */}
          <div className="form-row two-col">
            <div>
              <label>数量</label>
              <input
                id="qty-input"
                type="number"
                placeholder="0"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                min="0"
                step="any"
                inputMode="decimal"
              />
            </div>
            <div>
              <label>単位</label>
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                {UNITS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>

          {/* カテゴリ（自動判定済みを表示・変更も可能） */}
          <div className="form-row">
            <label>
              カテゴリ
              <span className="auto-label">自動判定</span>
            </label>
            <div className="category-select-row">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`cat-pill ${form.category === c.value ? 'active' : ''}`}
                  style={form.category === c.value ? { backgroundColor: CATEGORY_COLORS[c.value], borderColor: CATEGORY_COLORS[c.value] } : {}}
                  onClick={() => setForm({ ...form, category: c.value })}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <label>賞味期限（任意）</label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
            />
          </div>
          <button className="btn-primary full-width" onClick={handleAdd}>追加する</button>
        </div>
      )}

      {/* フィルター */}
      <div className="filter-chips">
        <button
          className={`chip ${filterCat === 'all' ? 'active' : ''}`}
          onClick={() => setFilterCat('all')}
        >
          すべて
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            className={`chip ${filterCat === c.value ? 'active' : ''}`}
            style={filterCat === c.value ? { backgroundColor: CATEGORY_COLORS[c.value], borderColor: CATEGORY_COLORS[c.value] } : {}}
            onClick={() => setFilterCat(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="ingredient-count">{sorted.length}件の食材</div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <p>食材が登録されていません</p>
          <p className="sub">「＋ 追加」から食材を登録してください</p>
        </div>
      ) : (
        <ul className="ingredient-list">
          {sorted.map((ing) => (
            <li key={ing.id} className={`ingredient-item ${ing.quantity === 0 ? 'empty' : ''}`}>
              <div
                className="category-dot"
                style={{ backgroundColor: CATEGORY_COLORS[ing.category] }}
              />
              <div className="ingredient-info">
                <span className="ingredient-name">{ing.name}</span>
                {ing.expiryDate && (
                  <span className="expiry">期限: {ing.expiryDate}</span>
                )}
              </div>
              <div className="ingredient-qty">
                {editingId === ing.id ? (
                  <div className="qty-edit">
                    <input
                      type="number"
                      value={editQty}
                      onChange={(e) => setEditQty(e.target.value)}
                      min="0"
                      step="any"
                      inputMode="decimal"
                      autoFocus
                    />
                    <span>{ing.unit}</span>
                    <button onClick={() => handleEditQty(ing.id, parseFloat(editQty) || 0)}>✓</button>
                    <button onClick={() => setEditingId(null)}>✕</button>
                  </div>
                ) : (
                  <button
                    className="qty-btn"
                    onClick={() => { setEditingId(ing.id); setEditQty(String(ing.quantity)); }}
                  >
                    {ing.quantity}{ing.unit}
                  </button>
                )}
              </div>
              <button
                className="delete-btn"
                onClick={() => onRemove(ing.id)}
                aria-label="削除"
              >
                🗑
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
