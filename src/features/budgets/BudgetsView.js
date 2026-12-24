import React, { useEffect, useMemo, useState } from 'react';
import { formatMoney } from '../../utils/formatCurrency';

const STORAGE_KEY = 'expense_tracker_budgets';
const DEFAULT_BUDGETS = {
  'Uy-joy': 4000000,
  'Oziq-ovqat': 2000000,
  Kommunal: 800000,
  Transport: 600000,
  Kafe: 500000,
  'Ta’lim': 800000,
  'Salomatlik': 500000,
  Aloqa: 300000,
};

function readBudgets() {
  try {
    return { ...DEFAULT_BUDGETS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return DEFAULT_BUDGETS;
  }
}

export function BudgetsView({ transactions = [] }) {
  const [budgets, setBudgets] = useState(readBudgets);
  const monthKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
  }, [budgets]);

  const spending = useMemo(() => transactions
    .filter((item) => item.type === 'expense' && String(item.date).startsWith(monthKey))
    .reduce((totals, item) => {
      totals[item.category] = (totals[item.category] || 0) + Number(item.amount);
      return totals;
    }, {}), [transactions, monthKey]);

  const categoryNames = [...new Set([...Object.keys(budgets), ...Object.keys(spending)])]
    .sort((first, second) => (spending[second] || 0) - (spending[first] || 0));
  const totalBudget = categoryNames.reduce((sum, category) => sum + (Number(budgets[category]) || 0), 0);
  const totalSpent = Object.values(spending).reduce((sum, amount) => sum + amount, 0);
  const overBudgetCount = categoryNames.filter((category) =>
    Number(budgets[category]) > 0 && (spending[category] || 0) > Number(budgets[category]),
  ).length;

  function updateBudget(category, value) {
    setBudgets((current) => ({ ...current, [category]: value === '' ? '' : Number(value) }));
  }

  return (
    <section className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Reja va nazorat</p>
          <h1 className="m-0 text-3xl font-extrabold tracking-tight text-slate-900">Byudjetlar</h1>
          <p className="mb-0 mt-2 text-sm text-slate-500">Har bir yo‘nalish uchun oylik limit belgilang.</p>
        </div>
        <span className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold capitalize text-slate-600">
          {new Intl.DateTimeFormat('uz-UZ', { month: 'long', year: 'numeric' }).format(new Date())}
        </span>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary label="Jami limit" value={formatMoney(totalBudget)} />
        <Summary label="Shu oy sarflandi" value={formatMoney(totalSpent)} tone="rose" />
        <Summary label="Limitdan oshgan" value={`${overBudgetCount} ta kategoriya`} tone={overBudgetCount ? 'amber' : 'green'} />
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 className="m-0 text-base font-bold text-slate-900">Kategoriya limitlari</h2>
          <p className="mb-0 mt-1 text-xs text-slate-500">Limitlarni summani o‘zgartirib yangilang. Qiymatlar shu qurilmada saqlanadi.</p>
        </div>
        <div className="divide-y divide-slate-100">
          {categoryNames.map((category) => {
            const spent = spending[category] || 0;
            const limit = Number(budgets[category]) || 0;
            const ratio = limit ? (spent / limit) * 100 : 0;
            const overLimit = limit > 0 && spent > limit;
            const nearLimit = limit > 0 && ratio >= 80 && !overLimit;
            const barColor = overLimit ? 'bg-rose-500' : nearLimit ? 'bg-amber-500' : 'bg-emerald-600';
            return (
              <article key={category} className="grid gap-4 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_170px] sm:items-center sm:px-6">
                <div className="min-w-0">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="m-0 truncate text-sm font-semibold text-slate-800">{category}</h3>
                    <span className={`shrink-0 text-xs font-semibold ${overLimit ? 'text-rose-600' : nearLimit ? 'text-amber-700' : 'text-slate-500'}`}>
                      {limit ? `${Math.round(ratio)}% ishlatildi` : 'Limit belgilanmagan'}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${Math.min(ratio, 100)}%` }} />
                  </div>
                  <p className="mb-0 mt-2 text-xs text-slate-500">
                    Sarflandi <span className="font-semibold text-slate-700">{formatMoney(spent)}</span>
                    {limit > 0 && <span> / {formatMoney(limit)}</span>}
                  </p>
                </div>
                <label className="relative block">
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">Oylik limit</span>
                  <input
                    aria-label={`${category} oylik limiti`}
                    type="number"
                    min="0"
                    step="50000"
                    value={budgets[category]}
                    onChange={(event) => updateBudget(category, event.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 pr-14 text-sm font-semibold text-slate-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-3 text-[10px] font-medium text-slate-400">so‘m</span>
                </label>
              </article>
            );
          })}
        </div>
      </section>
    </section>
  );
}

function Summary({ label, value, tone = 'default' }) {
  const color = tone === 'rose' ? 'text-rose-600' : tone === 'amber' ? 'text-amber-700' : tone === 'green' ? 'text-emerald-700' : 'text-slate-900';
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="m-0 text-xs font-semibold text-slate-500">{label}</p>
      <p className={`mb-0 mt-3 break-words text-xl font-extrabold tracking-tight ${color}`}>{value}</p>
    </article>
  );
}