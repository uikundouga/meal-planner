import { useState } from 'react';
import type { Ingredient, MealHistory, MealIngredient, MealPlan, Meal } from '../types';
import { suggestWeeklyMeals } from '../services/claudeApi';
import { suggestMealsLocally } from '../utils/localMealSuggester';

interface Props {
  inventory: Ingredient[];
  history: MealHistory[];
  mealPlans: MealPlan[];
  apiKey: string;
  getMissingIngredients: (required: MealIngredient[]) => MealIngredient[];
  onAddPlan: (plan: Omit<MealPlan, 'id' | 'createdAt'>) => MealPlan;
  onConfirmPlan: (planId: string) => void;
  onDeletePlan: (planId: string) => void;
}

function MealCard({ meal, type }: { meal: Meal; type: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="meal-card">
      <div className="meal-card-header" onClick={() => setOpen(!open)}>
        <span className="meal-type-badge">{type}</span>
        <span className="meal-name">{meal.name}</span>
        <span className="meal-time">⏱ {meal.cookingTime}分</span>
        <span className="expand-icon">{open ? '▲' : '▼'}</span>
      </div>
      {open && (
        <div className="meal-card-body">
          <p className="meal-desc">{meal.description}</p>
          <div className="meal-section">
            <strong>食材（2人分）</strong>
            <ul>
              {meal.ingredients.map((ing, i) => (
                <li key={i}>{ing.name} {ing.quantity}{ing.unit}</li>
              ))}
            </ul>
          </div>
          {meal.instructions && (
            <div className="meal-section">
              <strong>手順</strong>
              <p>{meal.instructions}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function MealPlanTab({
  inventory,
  history,
  mealPlans,
  apiKey,
  getMissingIngredients,
  onAddPlan,
  onConfirmPlan,
  onDeletePlan,
}: Props) {
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const applyPlans = (suggestion: Awaited<ReturnType<typeof suggestWeeklyMeals>>) => {
    for (const day of suggestion.days) {
      const allIngredients: MealIngredient[] = [
        ...day.breakfast.ingredients,
        ...day.lunch.ingredients,
        ...day.dinner.ingredients,
      ];
      const missing = getMissingIngredients(allIngredients);
      onAddPlan({
        date: day.date,
        breakfast: day.breakfast,
        lunch: day.lunch,
        dinner: day.dinner,
        status: 'proposed',
        missingIngredients: missing,
      });
    }
  };

  const handleLocalSuggest = () => {
    setError('');
    const suggestion = suggestMealsLocally(inventory, days, startDate);
    applyPlans(suggestion);
  };

  const handleSuggest = async () => {
    if (!apiKey) {
      setError('設定タブでAnthropicのAPIキーを設定してください');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const suggestion = await suggestWeeklyMeals(apiKey, inventory, history, startDate, days);
      applyPlans(suggestion);
    } catch (e) {
      setError(e instanceof Error ? e.message : '献立の生成に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const sortedPlans = [...mealPlans].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>AI 献立提案</h2>
      </div>

      <div className="suggest-form">
        <div className="form-row two-col">
          <div>
            <label>開始日</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div>
            <label>日数</label>
            <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
              <option value={1}>1日</option>
              <option value={3}>3日</option>
              <option value={7}>1週間</option>
            </select>
          </div>
        </div>
        <button
          className="btn-primary full-width suggest-btn"
          onClick={handleSuggest}
          disabled={loading}
        >
          {loading ? (
            <span className="loading-dots">AIが献立を考えています<span>.</span><span>.</span><span>.</span></span>
          ) : (
            `✨ AI提案（${days}日分）`
          )}
        </button>
        <button
          className="btn-secondary full-width"
          onClick={handleLocalSuggest}
          disabled={loading}
        >
          📦 在庫から自動提案（APIキー不要）
        </button>
        {error && <div className="error-msg">{error}</div>}
      </div>

      {sortedPlans.length === 0 ? (
        <div className="empty-state">
          <p>献立がまだありません</p>
          <p className="sub">日数を選んでAIに献立を提案してもらいましょう</p>
        </div>
      ) : (
        <div className="plan-list">
          {sortedPlans.map((plan) => (
            <div key={plan.id} className={`plan-block ${plan.status === 'confirmed' ? 'confirmed' : ''}`}>
              <div className="plan-block-header">
                <span className="plan-date">{plan.date}</span>
                {plan.status === 'confirmed' ? (
                  <span className="badge confirmed">✓ 決定済み</span>
                ) : (
                  <span className="badge proposed">提案中</span>
                )}
              </div>

              {plan.breakfast && <MealCard meal={plan.breakfast} type="朝食" />}
              {plan.lunch && <MealCard meal={plan.lunch} type="昼食" />}
              {plan.dinner && <MealCard meal={plan.dinner} type="夕食" />}

              {plan.missingIngredients.length > 0 && (
                <div className="missing-info">
                  <strong>⚠️ 不足食材（決定時に買い物リストへ追加）</strong>
                  <ul>
                    {plan.missingIngredients.map((m, i) => (
                      <li key={i}>{m.name} {m.quantity}{m.unit}</li>
                    ))}
                  </ul>
                </div>
              )}

              {plan.status === 'proposed' && (
                <div className="plan-actions">
                  <button
                    className="btn-primary"
                    onClick={() => onConfirmPlan(plan.id)}
                  >
                    採用する
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => onDeletePlan(plan.id)}
                  >
                    不採用
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
