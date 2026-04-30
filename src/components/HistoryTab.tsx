import type { MealHistory } from '../types';

interface Props {
  history: MealHistory[];
}

const MEAL_TYPE_LABEL: Record<MealHistory['mealType'], string> = {
  breakfast: '朝食',
  lunch: '昼食',
  dinner: '夕食',
};

const MEAL_TYPE_COLOR: Record<MealHistory['mealType'], string> = {
  breakfast: '#ff9800',
  lunch: '#4caf50',
  dinner: '#2196f3',
};

export function HistoryTab({ history }: Props) {
  const sorted = [...history].sort((a, b) => b.date.localeCompare(a.date));

  const grouped = sorted.reduce<Record<string, MealHistory[]>>((acc, h) => {
    if (!acc[h.date]) acc[h.date] = [];
    acc[h.date].push(h);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>献立履歴</h2>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <p>献立履歴がありません</p>
          <p className="sub">献立を決定すると履歴が保存されます</p>
        </div>
      ) : (
        <div className="history-list">
          {dates.map((date) => (
            <div key={date} className="history-day">
              <div className="history-date">{date}</div>
              <div className="history-meals">
                {['breakfast', 'lunch', 'dinner'].map((type) => {
                  const meal = grouped[date].find((h) => h.mealType === type);
                  if (!meal) return null;
                  return (
                    <div key={type} className="history-meal-item">
                      <span
                        className="history-type-badge"
                        style={{ backgroundColor: MEAL_TYPE_COLOR[meal.mealType] }}
                      >
                        {MEAL_TYPE_LABEL[meal.mealType]}
                      </span>
                      <span className="history-meal-name">{meal.mealName}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {history.length > 0 && (
        <div className="history-stats">
          <p>合計 {dates.length}日分 · {history.length}食の記録</p>
        </div>
      )}
    </div>
  );
}
