import { useState, useEffect } from 'react';
import { useExpenses } from './hooks/useExpenses';
import { Dashboard } from './components/Dashboard';
import { AddExpenseForm } from './components/AddExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { FeedbackMessage } from './components/FeedbackMessage';
import { BudgetsView } from './components/BudgetsView';
import { Wallet, LayoutDashboard, ListPlus, History, Moon, Sun, Target } from 'lucide-react';

type Tab = 'dashboard' | 'budgets' | 'add' | 'history';

function App() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches) || true;
    }
    return true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className="flex flex-col h-[100dvh] w-full overflow-hidden transition-colors duration-300 bg-gray-50 dark:bg-dark-900 dark:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-primary-900/20 dark:via-dark-900 dark:to-dark-900">
      
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:py-8 pb-24 relative">
        <div className="max-w-3xl mx-auto space-y-6 relative">
          
          {/* Theme Toggle */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="absolute top-0 right-0 p-2 rounded-full glass-card text-gray-600 dark:text-gray-300 hover:text-primary-500 transition-colors z-10"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {/* Header */}
          <header className="text-center space-y-4 animate-fade-in pt-4">
            <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 rounded-2xl border border-primary-500/20 mb-2">
              <Wallet size={32} className="text-primary-500 dark:text-primary-400" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500 dark:from-primary-400 dark:to-accent-400">
              WHERE DID MY MONEY GO?
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Roasting app whenever you spend too much money</p>
          </header>

          {/* Global Feedback Message */}
          <FeedbackMessage expenses={expenses} />

          {/* Main Content Areas */}
          <main className="relative w-full">
            {activeTab === 'dashboard' && <Dashboard expenses={expenses} />}
            {activeTab === 'budgets' && <BudgetsView expenses={expenses} />}
            {activeTab === 'add' && (
              <div className="max-w-xl mx-auto">
                <AddExpenseForm onAdd={(e) => { addExpense(e); setActiveTab('history'); }} />
              </div>
            )}
            {activeTab === 'history' && <ExpenseList expenses={expenses} onDelete={deleteExpense} />}
          </main>
          
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card mx-2 mb-2 p-1.5 flex rounded-2xl z-50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] safe-bottom">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 py-2 px-1 rounded-xl font-medium text-[10px] sm:text-xs transition-all duration-200 flex flex-col items-center justify-center gap-1
            ${activeTab === 'dashboard' ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
          `}
        >
          <div className={`p-1.5 rounded-lg ${activeTab === 'dashboard' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' : 'bg-transparent'}`}>
            <LayoutDashboard size={20} />
          </div>
          <span className="truncate w-full text-center">Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab('budgets')}
          className={`flex-1 py-2 px-1 rounded-xl font-medium text-[10px] sm:text-xs transition-all duration-200 flex flex-col items-center justify-center gap-1
            ${activeTab === 'budgets' ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
          `}
        >
          <div className={`p-1.5 rounded-lg ${activeTab === 'budgets' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' : 'bg-transparent'}`}>
            <Target size={20} />
          </div>
          <span className="truncate w-full text-center">Budgets</span>
        </button>
        <button 
          onClick={() => setActiveTab('add')}
          className={`flex-1 py-2 px-1 rounded-xl font-medium text-[10px] sm:text-xs transition-all duration-200 flex flex-col items-center justify-center gap-1
            ${activeTab === 'add' ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
          `}
        >
          <div className={`p-1.5 rounded-lg ${activeTab === 'add' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' : 'bg-transparent'}`}>
            <ListPlus size={20} />
          </div>
          <span className="truncate w-full text-center">Add</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-2 px-1 rounded-xl font-medium text-[10px] sm:text-xs transition-all duration-200 flex flex-col items-center justify-center gap-1
            ${activeTab === 'history' ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
          `}
        >
          <div className={`p-1.5 rounded-lg ${activeTab === 'history' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' : 'bg-transparent'}`}>
            <History size={20} />
          </div>
          <span className="truncate w-full text-center">History</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
