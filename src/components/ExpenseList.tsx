import type { FC } from 'react';
import type { Expense } from '../types/Expense';
import { Trash2, Calendar, Pin } from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '../utils/formatCurrency';

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export const ExpenseList: FC<Props> = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="glass-card p-8 text-center animate-fade-in">
        <p className="text-gray-400 italic">No expenses recorded yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-slide-up">
      {expenses.map((expense) => (
        <div 
          key={expense.id} 
          className="glass-card p-4 flex items-center justify-between group hover:bg-gray-100 dark:hover:bg-dark-800/90 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg relative
              ${expense.category === 'Food' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' :
                expense.category === 'Transport' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                expense.category === 'Bills' ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400' :
                expense.category === 'Shopping' ? 'bg-purple-500/20 text-purple-600 dark:text-purple-400' :
                expense.category === 'Entertainment' ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400' :
                'bg-gray-500/20 text-gray-600 dark:text-gray-400'
              }
            `}>
              {expense.category.charAt(0)}
              {expense.isImportant && (
                <div className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full p-0.5 shadow-sm">
                  <Pin size={10} className="fill-current" />
                </div>
              )}
            </div>
            
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-gray-900 dark:text-white text-lg">{formatCurrency(expense.amount)}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{expense.category}</span>
                {expense.isImportant && (
                  <span className="text-[10px] font-medium bg-rose-500/10 text-rose-500 dark:text-rose-400 px-1.5 py-0.5 rounded">Pinned</span>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Calendar size={14} />
                <span>{format(new Date(expense.date), 'MMM d, yyyy')}</span>
                {expense.note && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="truncate max-w-[150px] sm:max-w-[300px]">{expense.note}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button 
            onClick={() => onDelete(expense.id)}
            className="p-2 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
            title="Delete Expense"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ))}
    </div>
  );
};
