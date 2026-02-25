import React from 'react';
import { Trash2, Edit2, ShoppingBag, Utensils, Car, Home, Film, Heart, Zap, MoreHorizontal } from 'lucide-react';
import { Expense, Category } from '../types';
import { formatCurrency, cn } from '../utils';
import { format } from 'date-fns';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

const CategoryIcon = ({ category, className }: { category: Category; className?: string }) => {
  switch (category) {
    case 'Food': return <Utensils className={className} />;
    case 'Transport': return <Car className={className} />;
    case 'Housing': return <Home className={className} />;
    case 'Entertainment': return <Film className={className} />;
    case 'Health': return <Heart className={className} />;
    case 'Utilities': return <Zap className={className} />;
    case 'Shopping': return <ShoppingBag className={className} />;
    default: return <MoreHorizontal className={className} />;
  }
};

const CategoryColors: Record<Category, string> = {
  Food: 'bg-red-100 text-red-600',
  Transport: 'bg-blue-100 text-blue-600',
  Housing: 'bg-green-100 text-green-600',
  Entertainment: 'bg-purple-100 text-purple-600',
  Health: 'bg-pink-100 text-pink-600',
  Utilities: 'bg-yellow-100 text-yellow-600',
  Shopping: 'bg-indigo-100 text-indigo-600',
  Other: 'bg-gray-100 text-gray-600',
};

export function ExpenseList({ expenses, onDelete, onEdit }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
        <p className="text-gray-500">No expenses found. Start by adding one!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Expense</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {expenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">{expense.description || 'No description'}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className={cn(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium",
                    CategoryColors[expense.category]
                  )}>
                    <CategoryIcon category={expense.category} className="w-3 h-3" />
                    {expense.category}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500">
                    {format(new Date(expense.date), 'MMM d, yyyy')}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(expense.amount)}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(expense)}
                      className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(expense.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
