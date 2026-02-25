export type Category = 
  | 'Food' 
  | 'Transport' 
  | 'Housing' 
  | 'Entertainment' 
  | 'Health' 
  | 'Utilities' 
  | 'Shopping'
  | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string; // ISO string
  description: string;
}

export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Housing',
  'Entertainment',
  'Health',
  'Utilities',
  'Shopping',
  'Other'
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#F87171',
  Transport: '#60A5FA',
  Housing: '#34D399',
  Entertainment: '#A78BFA',
  Health: '#F472B6',
  Utilities: '#FBBF24',
  Shopping: '#818CF8',
  Other: '#94A3B8'
};
