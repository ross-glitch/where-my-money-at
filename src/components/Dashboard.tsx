import type { FC } from 'react';
import type { Expense, Category } from '../types/Expense';
import { isToday, isThisWeek, subDays, isSameDay, format } from 'date-fns';
import { formatCurrency } from '../utils/formatCurrency';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

interface Props {
  expenses: Expense[];
}

const PIE_COLORS: Record<Category, string> = {
  Food: '#10b981',       // emerald-500
  Transport: '#3b82f6',  // blue-500
  Bills: '#f43f5e',      // rose-500
  Shopping: '#a855f7',   // purple-500
  Entertainment: '#f59e0b',// amber-500
  Other: '#6b7280',      // gray-500
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 !bg-white/90 dark:!bg-dark-800/90 shadow-lg border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white">
        <p className="font-semibold">{payload[0].name}</p>
        <p className="text-primary-500 dark:text-primary-400 font-medium tracking-wide">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export const Dashboard: FC<Props> = ({ expenses }) => {
  const todayTotal = expenses
    .filter(e => isToday(new Date(e.date)))
    .reduce((sum, e) => sum + e.amount, 0);

  const weekTotal = expenses
    .filter(e => isThisWeek(new Date(e.date)))
    .reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({ name, value }));

  const totalAllTime = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Daily spend for past 7 days
  const last7Days = Array.from({ length: 7 })
    .map((_, i) => subDays(new Date(), i))
    .reverse();

  const dailySpends = last7Days.map(day => {
    const amount = expenses
      .filter(e => isSameDay(new Date(e.date), day))
      .reduce((sum, e) => sum + e.amount, 0);
    return { date: day, amount };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider mb-2">Today's Spend</p>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">{formatCurrency(todayTotal)}</h2>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider mb-2">This Week</p>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">{formatCurrency(weekTotal)}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
          {totalAllTime === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">No data to display yet.</p>
          ) : (
            <div className="w-full">
              <div className="h-48 md:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[entry.name as Category] || PIE_COLORS.Other} stroke="rgba(0,0,0,0)" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-2">
                {pieData.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: PIE_COLORS[entry.name as Category] || PIE_COLORS.Other }}
                    ></span>
                    {entry.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Daily Spend (Past 7 Days)</h3>
          <div className="space-y-1">
            {dailySpends.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-white/5 last:border-0">
                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {isToday(item.date) ? 'Today' : format(item.date, 'EEEE, MMM d')}
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(item.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
