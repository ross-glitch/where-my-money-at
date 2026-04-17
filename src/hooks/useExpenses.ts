import { useState, useEffect } from 'react';
import type { Expense } from '../types/Expense';

const STORAGE_KEY = 'where-did-my-money-go-expenses';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const clearAll = () => {
    setExpenses([]);
  };

  return { expenses, addExpense, deleteExpense, clearAll };
}
