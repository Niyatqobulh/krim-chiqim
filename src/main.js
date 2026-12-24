import { Navbar } from './components/Navbar.js';
// import { Dashboard } from './features/dashboard/Dashboard.js';
// import { TransactionsView } from './features/transactions/TransactionsView.js';
// import { TransactionForm } from './features/transactions/TransactionForm.js';

const app = document.getElementById('app');

let currentTab = 'dashboard';

function renderApp() {
  app.innerHTML = '';

  const navbar = Navbar({
    activeTab: currentTab,
    onNavigate: (tab) => {
      currentTab = tab;
      renderApp();
    },
    onAddClick: () => {
      // Bu yerda TransactionForm modalini ochasiz yoki transactions sahifasiga o'tasiz
      currentTab = 'transactions';
      renderApp();
    },
  });

  const main = document.createElement('main');
  main.className = 'max-w-5xl mx-auto px-4 sm:px-6 py-6';

  if (currentTab === 'dashboard') {
    main.innerHTML = '<h2 class="text-xl font-semibold">Dashboard qismi</h2>';
    // main.append(Dashboard());
  } else {
    main.innerHTML = '<h2 class="text-xl font-semibold">Tranzaksiyalar qismi</h2>';
    // main.append(TransactionsView());
  }

  app.append(navbar, main);
}

renderApp();