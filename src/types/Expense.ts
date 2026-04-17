export type Category = 'Food' | 'Transport' | 'Bills' | 'Shopping' | 'Entertainment' | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  note?: string;
  date: number; // Unix timestamp
  isImportant?: boolean;
}

export interface Budget {
  category: Category;
  limit: number;
}
