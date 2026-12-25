import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './features/dashboard/Dashboard';
import { TransactionsView } from './features/transactions/TransactionsView';
import { TransactionForm } from './features/transactions/TransactionForm';
import { BudgetsView } from './features/budgets/BudgetsView';
import { CategoriesView } from './features/categories/CategoriesView';
import { ReportsView } from './features/reports/ReportsView';
import { transactionStorage } from './services/transactionStorage';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState(() => transactionStorage.getAll());
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsFormOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleAddTransaction(transaction) {
    transactionStorage.add(transaction);
    setTransactions(transactionStorage.getAll());
    setIsFormOpen(false);
  }

  function handleDeleteTransaction(id) {
    transactionStorage.remove(id);
    setTransactions(transactionStorage.getAll());
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <Navbar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        onAddClick={() => setIsFormOpen(true)}
      />

      <main className="mx-auto min-w-0 w-full max-w-6xl flex-1 p-5 sm:p-8 lg:p-10">
        {activeTab === 'dashboard' && (
          <Dashboard transactions={transactions} onNavigate={setActiveTab} />
        )}
        {activeTab === 'transactions' && (
          <TransactionsView
            transactions={transactions}
            onDelete={handleDeleteTransaction}
            onAddClick={() => setIsFormOpen(true)}
          />
        )}
        {activeTab === 'budgets' && <BudgetsView transactions={transactions} />}
        {activeTab === 'categories' && <CategoriesView transactions={transactions} />}
        {activeTab === 'reports' && <ReportsView transactions={transactions} />}
      </main>

      {isFormOpen && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsFormOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <TransactionForm
            onSubmit={handleAddTransaction}
            onClose={() => setIsFormOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
