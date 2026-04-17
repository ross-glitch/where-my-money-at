import { useState, useEffect } from 'react';
import type { Budget, Category } from '../types/Expense';

const STORAGE_KEY = 'where-did-my-money-go-budgets';

const INITIAL_BUDGETS: Budget[] = [
  { category: 'Food', limit: 0 },
  { category: 'Transport', limit: 0 },
  { category: 'Bills', limit: 0 },
  { category: 'Shopping', limit: 0 },
  { category: 'Entertainment', limit: 0 },
  { category: 'Other', limit: 0 },
];

export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure all categories exist even if we add new ones later
      return INITIAL_BUDGETS.map(init => {
        const found = parsed.find((p: Budget) => p.category === init.category);
        return found || init;
      });
    }
    return INITIAL_BUDGETS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
  }, [budgets]);

  const updateBudget = (category: Category, limit: number) => {
    setBudgets(prev => prev.map(b => b.category === category ? { ...b, limit } : b));
  };

  return { budgets, updateBudget };
}
