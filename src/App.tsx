import { useState } from 'react';
import type { TabType } from './types';
import { useInventory } from './hooks/useInventory';
import { useMealPlan } from './hooks/useMealPlan';
import { useShoppingList } from './hooks/useShoppingList';
import { InventoryTab } from './components/InventoryTab';
import { MealPlanTab } from './components/MealPlanTab';
import { ShoppingListTab } from './components/ShoppingListTab';
import { HistoryTab } from './components/HistoryTab';
import { SettingsTab } from './components/SettingsTab';
import { storage } from './utils/storage';
import './App.css';

const TABS: { id: TabType | 'settings'; label: string; icon: string }[] = [
  { id: 'inventory', label: '在庫', icon: '🧺' },
  { id: 'mealplan', label: '献立', icon: '🍳' },
  { id: 'shopping', label: '買い物', icon: '🛒' },
  { id: 'history', label: '履歴', icon: '📖' },
  { id: 'settings', label: '設定', icon: '⚙️' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType | 'settings'>('inventory');
  const [apiKey, setApiKey] = useState(() => storage.getApiKey());

  const { ingredients, addIngredient, updateIngredient, removeIngredient, deductIngredients, getMissingIngredients } = useInventory();
  const { mealPlans, history, addMealPlan, confirmMealPlan, deleteMealPlan } = useMealPlan();
  const { items: shoppingItems, addItems, addItem, toggleItem, removeItem, clearChecked } = useShoppingList();

  const handleConfirmPlan = (planId: string) => {
    confirmMealPlan(planId, deductIngredients, addItems);
  };

  const shoppingCount = shoppingItems.filter((i) => !i.checked).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍽 献立管理</h1>
        <span className="header-sub">2人分</span>
      </header>

      <main className="app-main">
        {activeTab === 'inventory' && (
          <InventoryTab
            ingredients={ingredients}
            onAdd={addIngredient}
            onUpdate={updateIngredient}
            onRemove={removeIngredient}
          />
        )}
        {activeTab === 'mealplan' && (
          <MealPlanTab
            inventory={ingredients}
            history={history}
            mealPlans={mealPlans}
            apiKey={apiKey}
            getMissingIngredients={getMissingIngredients}
            onAddPlan={addMealPlan}
            onConfirmPlan={handleConfirmPlan}
            onDeletePlan={deleteMealPlan}
          />
        )}
        {activeTab === 'shopping' && (
          <ShoppingListTab
            items={shoppingItems}
            onToggle={toggleItem}
            onRemove={removeItem}
            onAdd={addItem}
            onClearChecked={clearChecked}
          />
        )}
        {activeTab === 'history' && (
          <HistoryTab history={history} />
        )}
        {activeTab === 'settings' && (
          <SettingsTab apiKey={apiKey} onSave={setApiKey} />
        )}
      </main>

      <nav className="bottom-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id as TabType | 'settings')}
          >
            <span className="nav-icon">
              {tab.icon}
              {tab.id === 'shopping' && shoppingCount > 0 && (
                <span className="badge">{shoppingCount}</span>
              )}
            </span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
