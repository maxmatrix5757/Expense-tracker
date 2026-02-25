import React, { useState, useEffect } from 'react';
import { Plus, Wallet, LayoutDashboard, ListFilter, Settings, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Expense, Category } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { Dashboard } from './components/Dashboard';
import { cn } from './utils';

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Load expenses from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('spendwise_expenses');
    if (saved) {
      try {
        setExpenses(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse expenses', e);
      }
    }
  }, []);

  // Save expenses to localStorage
  useEffect(() => {
    localStorage.setItem('spendwise_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (data: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...data,
      id: crypto.randomUUID(),
    };
    setExpenses([newExpense, ...expenses]);
  };

  const handleUpdateExpense = (data: Omit<Expense, 'id'>) => {
    if (!editingExpense) return;
    setExpenses(expenses.map(exp => 
      exp.id === editingExpense.id ? { ...data, id: exp.id } : exp
    ));
    setEditingExpense(undefined);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      setExpenses(expenses.filter(exp => exp.id !== id));
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const filteredExpenses = expenses.filter(exp => 
    exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exp.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar / Navigation */}
      <nav className="fixed left-0 top-0 h-full w-20 md:w-64 bg-white border-r border-gray-100 flex flex-col z-40">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <span className="hidden md:block text-xl font-bold tracking-tight text-gray-900">SpendWise</span>
        </div>

        <div className="flex-1 px-4 space-y-2 mt-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              activeTab === 'dashboard' 
                ? "bg-indigo-50 text-indigo-600 font-semibold" 
                : "text-gray-500 hover:bg-gray-50"
            )}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="hidden md:block">Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              activeTab === 'expenses' 
                ? "bg-indigo-50 text-indigo-600 font-semibold" 
                : "text-gray-500 hover:bg-gray-50"
            )}
          >
            <ListFilter className="w-5 h-5" />
            <span className="hidden md:block">Transactions</span>
          </button>
        </div>

        <div className="p-4 border-t border-gray-50">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 transition-all">
            <Settings className="w-5 h-5" />
            <span className="hidden md:block">Settings</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-20 md:pl-64 min-h-screen">
        <header className="sticky top-0 bg-gray-50/80 backdrop-blur-md z-30 px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeTab === 'dashboard' ? 'Overview' : 'Transactions'}
            </h1>
            <p className="text-sm text-gray-500">Welcome back, here's your spending summary.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search expenses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all w-64 text-sm"
              />
            </div>
            <button
              onClick={() => {
                setEditingExpense(undefined);
                setIsFormOpen(true);
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New
            </button>
          </div>
        </header>

        <div className="px-6 pb-12">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Dashboard expenses={expenses} />
              </motion.div>
            ) : (
              <motion.div
                key="expenses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <ExpenseList 
                  expenses={filteredExpenses} 
                  onDelete={handleDeleteExpense}
                  onEdit={handleEditExpense}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ExpenseForm 
              onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
              onClose={() => {
                setIsFormOpen(false);
                setEditingExpense(undefined);
              }}
              initialData={editingExpense}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
