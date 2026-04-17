import { useState } from 'react';
import type { FC } from 'react';
import { useBudgets } from '../hooks/useBudgets';
import type { Expense, Category } from '../types/Expense';
import { Target, PencilLine, Check } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { isThisMonth } from 'date-fns';

interface Props {
  expenses: Expense[];
}

export const BudgetsView: FC<Props> = ({ expenses }) => {
  const { budgets, updateBudget } = useBudgets();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editLimit, setEditLimit] = useState('');

  const currentMonthExpenses = expenses.filter(e => isThisMonth(new Date(e.date)));

  const handleSave = (category: Category) => {
    updateBudget(category, Number(editLimit) || 0);
    setEditingCategory(null);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 rounded-2xl border border-primary-500/20 mb-2">
          <Target size={32} className="text-primary-500 dark:text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Monthly Budgets</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Set limits for your monthly category spend.</p>
      </div>

      <div className="space-y-4">
        {budgets.map(budget => {
          const categorySpend = currentMonthExpenses
            .filter(e => e.category === budget.category)
            .reduce((sum, e) => sum + e.amount, 0);

          const percentUsed = budget.limit > 0 ? Math.min((categorySpend / budget.limit) * 100, 100) : 0;
          const isOverBudget = budget.limit > 0 && categorySpend > budget.limit;
          const isEditing = editingCategory === budget.category;

          return (
            <div key={budget.category} className="glass-card p-5">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{budget.category}</h3>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={editLimit}
                      onChange={e => setEditLimit(e.target.value)}
                      className="input-field py-1 px-2 text-sm w-24"
                      autoFocus
                    />
                    <button 
                      onClick={() => handleSave(budget.category)}
                      className="p-1.5 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                    >
                      <Check size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Limit: <span className="text-gray-900 dark:text-white">{budget.limit > 0 ? formatCurrency(budget.limit) : 'None'}</span>
                    </span>
                    <button 
                      onClick={() => {
                        setEditingCategory(budget.category);
                        setEditLimit(budget.limit.toString());
                      }}
                      className="p-1.5 text-gray-400 hover:text-primary-500 transition-colors"
                    >
                      <PencilLine size={16} />
                    </button>
                  </div>
                )}
              </div>

              {budget.limit > 0 && (
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{formatCurrency(categorySpend)} spent</span>
                    <span className={isOverBudget ? 'text-rose-500 font-medium' : 'text-gray-500'}>
                      {isOverBudget ? 'Over budget!' : `${formatCurrency(budget.limit - categorySpend)} left`}
                    </span>
                  </div>
                  <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? 'bg-rose-500' : percentUsed > 80 ? 'bg-amber-500' : 'bg-primary-500'}`}
                      style={{ width: `${percentUsed}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
