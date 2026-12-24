const STORAGE_KEY = 'expense_tracker_transactions';
const DEMO_SEED_KEY = 'expense_tracker_demo_seeded';

function demoTransactions() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  const dateDaysAgo = (daysAgo) => {
    const day = String(Math.max(1, today.getDate() - daysAgo)).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return [
    { id: 'demo-income-salary', type: 'income', category: 'Maosh', note: 'Oylik maosh', amount: 12500000, date: dateDaysAgo(1) },
    { id: 'demo-expense-rent', type: 'expense', category: 'Uy-joy', note: 'Ijara to‘lovi', amount: 3200000, date: dateDaysAgo(2) },
    { id: 'demo-expense-grocery', type: 'expense', category: 'Oziq-ovqat', note: 'Haftalik bozor', amount: 685000, date: dateDaysAgo(3) },
    { id: 'demo-income-freelance', type: 'income', category: 'Qo‘shimcha daromad', note: 'Freelance loyiha', amount: 1800000, date: dateDaysAgo(4) },
    { id: 'demo-expense-utilities', type: 'expense', category: 'Kommunal', note: 'Elektr va gaz', amount: 320000, date: dateDaysAgo(5) },
    { id: 'demo-expense-course', type: 'expense', category: 'Ta’lim', note: 'Onlayn kurs', amount: 450000, date: dateDaysAgo(6) },
    { id: 'demo-expense-transport', type: 'expense', category: 'Transport', note: 'Taksi va avtobus', amount: 145000, date: dateDaysAgo(7) },
    { id: 'demo-expense-cafe', type: 'expense', category: 'Kafe', note: 'Tushlik', amount: 268000, date: dateDaysAgo(8) },
    { id: 'demo-expense-health', type: 'expense', category: 'Salomatlik', note: 'Dorixona', amount: 97000, date: dateDaysAgo(9) },
    { id: 'demo-expense-internet', type: 'expense', category: 'Aloqa', note: 'Internet to‘lovi', amount: 110000, date: dateDaysAgo(10) },
  ];
}

export const transactionStorage = {
  getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];

      if (!localStorage.getItem(DEMO_SEED_KEY)) {
        localStorage.setItem(DEMO_SEED_KEY, 'true');
        if (list.length === 0) {
          const samples = demoTransactions();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
          return samples.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
      }

      return list.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch {
      return [];
    }
  },

  add(item) {
    const list = this.getAll();
    const newItem = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      type: item.type,
      category: item.category.trim(),
      note: item.note.trim(),
      amount: Number(item.amount),
      date: item.date || new Date().toISOString(),
    };
    list.unshift(newItem);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return newItem;
  },

  remove(id) {
    const filtered = this.getAll().filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },
};