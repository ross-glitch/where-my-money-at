import type { FC } from 'react';
import type { Expense } from '../types/Expense';
import { isToday, subDays, isAfter } from 'date-fns';
import { AlertCircle, ThumbsUp, Flame, Coffee } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

interface Props {
  expenses: Expense[];
}

export const FeedbackMessage: FC<Props> = ({ expenses }) => {
  // Filter out important expenses from roasting logic completely
  const normalExpenses = expenses.filter(e => !e.isImportant);

  if (normalExpenses.length === 0) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 animate-fade-in">
        <ThumbsUp size={24} />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Suspiciously responsible today.</h3>
          <p className="text-sm opacity-80 text-gray-700 dark:text-gray-300">You haven't spent anything yet. Keep it up!</p>
        </div>
      </div>
    );
  }

  // Calculate unique days tracked using ALL normal expenses
  const uniqueDaysTracked = new Set(normalExpenses.map(e => new Date(e.date).toDateString())).size;

  if (uniqueDaysTracked < 7) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 animate-fade-in">
        <Flame size={24} />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Building your baseline.</h3>
          <p className="text-sm opacity-80 text-gray-700 dark:text-gray-300">
            Track expenses for {7 - uniqueDaysTracked} more unique {uniqueDaysTracked === 6 ? 'day' : 'days'} to unlock personalized feedback.
          </p>
        </div>
      </div>
    );
  }

  const todayExpenses = normalExpenses.filter(e => isToday(new Date(e.date)));
  const todayTotal = todayExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Get past 7 days historical baseline (excluding today)
  const past7DaysExpenses = normalExpenses.filter(e => 
    isAfter(new Date(e.date), subDays(new Date(), 7)) && !isToday(new Date(e.date))
  );
  
  const uniquePast7Days = new Set(past7DaysExpenses.map(e => new Date(e.date).toDateString()));
  const past7DaysTotal = past7DaysExpenses.reduce((sum, e) => sum + e.amount, 0);
  const averageDaily = uniquePast7Days.size > 0 ? past7DaysTotal / uniquePast7Days.size : 0;

  const foodTotal = todayExpenses
    .filter(e => e.category === 'Food')
    .reduce((sum, e) => sum + e.amount, 0);

  if (averageDaily > 0 && todayTotal > averageDaily * 1.5) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20 animate-fade-in">
        <AlertCircle size={24} />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Easy there, big spender!</h3>
          <p className="text-sm opacity-80 text-gray-700 dark:text-gray-300">
            You usually spend around {formatCurrency(averageDaily)} a day. You're at {formatCurrency(todayTotal)}!
          </p>
        </div>
      </div>
    );
  }

  if (todayTotal > 0 && foodTotal > todayTotal * 0.5) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 animate-fade-in">
        <Coffee size={24} />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">You're feeding a whole village!</h3>
          <p className="text-sm opacity-80 text-gray-700 dark:text-gray-300">Over 50% of your budget is going to food today.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-primary-500 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10 border-primary-200 dark:border-primary-500/20 animate-fade-in">
      <ThumbsUp size={24} />
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white">Perfectly Balanced.</h3>
        <p className="text-sm opacity-80 text-gray-700 dark:text-gray-300">Your spending is inline with your daily average of {formatCurrency(averageDaily)}.</p>
      </div>
    </div>
  );
};
