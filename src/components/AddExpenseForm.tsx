import { useState } from 'react';
import type { FC } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Expense, Category } from '../types/Expense';
import { PlusCircle } from 'lucide-react';

interface Props {
  onAdd: (expense: Expense) => void;
}

const CATEGORIES: Category[] = ['Food', 'Transport', 'Bills', 'Shopping', 'Entertainment', 'Other'];

export const AddExpenseForm: FC<Props> = ({ onAdd }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [isImportant, setIsImportant] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) return;

    // Convert local YYYY-MM-DD to a midnight timestamp in the user's timezone
    const selectedDate = new Date(date + 'T00:00:00');

    const newExpense: Expense = {
      id: uuidv4(),
      amount: Number(amount),
      category,
      note,
      date: selectedDate.getTime(),
      isImportant,
    };

    onAdd(newExpense);
    setAmount('');
    setNote('');
    setIsImportant(false);
    setDate(() => {
      const today = new Date();
      return today.toISOString().split('T')[0];
    });
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-4 animate-slide-up">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
        <PlusCircle size={20} className="text-primary-500 dark:text-primary-400" />
        Add Expense
      </h3>
      
      <div>
        <label className="block text-sm text-gray-400 mb-1 ml-1">Amount (₱)</label>
        <input
          type="number"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="input-field text-xl font-medium"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1 ml-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="input-field appearance-none"
          >
            {CATEGORIES.map(c => (
              <option key={c} value={c} className="bg-white dark:bg-dark-800 text-gray-900 dark:text-white">{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1 ml-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-field"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-1 ml-1">Note (Optional)</label>
        <input
          type="text"
          placeholder="What was this for?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="input-field"
        />
      </div>

      <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer transition-colors">
        <input
          type="checkbox"
          checked={isImportant}
          onChange={(e) => setIsImportant(e.target.checked)}
          className="w-5 h-5 rounded border-gray-300 text-primary-500 focus:ring-primary-500 dark:bg-dark-800 dark:border-white/20"
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900 dark:text-white">Important Expense</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">Exclude from roasting feedback (e.g. Tuition, Rent)</span>
        </div>
      </label>

      <button type="submit" className="btn-primary mt-2">
        Save Expense
      </button>
    </form>
  );
};
