import { useState } from 'react';
import type { ShoppingItem } from '../types';

interface Props {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (name: string, quantity: number, unit: string) => void;
  onClearChecked: () => void;
}

export function ShoppingListTab({ items, onToggle, onRemove, onAdd, onClearChecked }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', quantity: '', unit: 'g' });

  const handleAdd = () => {
    if (!form.name.trim() || !form.quantity) return;
    onAdd(form.name.trim(), parseFloat(form.quantity), form.unit);
    setForm({ name: '', quantity: '', unit: 'g' });
    setShowForm(false);
  };

  const unchecked = items.filter((i) => !i.checked);
  const checked = items.filter((i) => i.checked);

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>買い物リスト</h2>
        <div className="header-actions">
          {checked.length > 0 && (
            <button className="btn-secondary small" onClick={onClearChecked}>
              購入済みを削除
            </button>
          )}
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕' : '＋'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <div className="form-row">
            <label>食材名</label>
            <input
              type="text"
              placeholder="例: 玉ねぎ"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-row two-col">
            <div>
              <label>数量</label>
              <input
                type="number"
                placeholder="0"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                min="0"
                step="any"
              />
            </div>
            <div>
              <label>単位</label>
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                {['g', 'kg', 'ml', 'L', '個', '本', '枚', '袋', 'パック', '缶', '束', '合'].map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
          <button className="btn-primary full-width" onClick={handleAdd}>追加する</button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-state">
          <p>買い物リストは空です</p>
          <p className="sub">献立を決定すると不足食材が自動追加されます</p>
        </div>
      ) : (
        <div className="shopping-sections">
          {unchecked.length > 0 && (
            <div className="shopping-section">
              <div className="section-title">未購入 ({unchecked.length}件)</div>
              <ul className="shopping-list">
                {unchecked.map((item) => (
                  <ShoppingItemRow
                    key={item.id}
                    item={item}
                    onToggle={onToggle}
                    onRemove={onRemove}
                  />
                ))}
              </ul>
            </div>
          )}
          {checked.length > 0 && (
            <div className="shopping-section">
              <div className="section-title checked-title">購入済み ({checked.length}件)</div>
              <ul className="shopping-list">
                {checked.map((item) => (
                  <ShoppingItemRow
                    key={item.id}
                    item={item}
                    onToggle={onToggle}
                    onRemove={onRemove}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ShoppingItemRow({
  item,
  onToggle,
  onRemove,
}: {
  item: ShoppingItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <li className={`shopping-item ${item.checked ? 'checked' : ''}`}>
      <button
        className={`check-btn ${item.checked ? 'checked' : ''}`}
        onClick={() => onToggle(item.id)}
        aria-label={item.checked ? '未購入に戻す' : '購入済みにする'}
      >
        {item.checked ? '✓' : ''}
      </button>
      <div className="shopping-info">
        <span className="shopping-name">{item.name}</span>
        <span className="shopping-qty">{item.quantity}{item.unit}</span>
        {item.sourceDate && (
          <span className="shopping-source">{item.sourceDate}の献立</span>
        )}
      </div>
      <button className="delete-btn" onClick={() => onRemove(item.id)} aria-label="削除">🗑</button>
    </li>
  );
}
