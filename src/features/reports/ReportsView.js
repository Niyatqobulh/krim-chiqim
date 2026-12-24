import React, { useMemo, useState } from 'react';
import { formatMoney } from '../../utils/formatCurrency';

function getMonthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function ReportsView({ transactions = [] }) {
  const [selectedMonth, setSelectedMonth] = useState(() => getMonthKey(new Date()));
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - index);
    return { value: getMonthKey(date), label: new Intl.DateTimeFormat('uz-UZ', { month: 'long', year: 'numeric' }).format(date) };
  });

  const monthly = useMemo(() => transactions.filter((item) => String(item.date).startsWith(selectedMonth)), [transactions, selectedMonth]);
  const income = monthly.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = monthly.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  const balance = income - expenses;
  const categories = Object.entries(monthly
    .filter((item) => item.type === 'expense')
    .reduce((totals, item) => {
      totals[item.category] = (totals[item.category] || 0) + Number(item.amount);
      return totals;
    }, {}))
    .sort((first, second) => second[1] - first[1]);
  const maxCategory = Math.max(...categories.map(([, amount]) => amount), 1);
  const maxCashFlow = Math.max(income, expenses, 1);

  return (
    <section className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Raqamlar bilan</p>
          <h1 className="m-0 text-3xl font-extrabold tracking-tight text-slate-900">Hisobotlar</h1>
          <p className="mb-0 mt-2 text-sm text-slate-500">Daromad, xarajat va sarf yo‘nalishlarini oyma-oy tahlil qiling.</p>
        </div>
        <label className="block">
          <span className="sr-only">Hisobot oyi</span>
          <select value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold capitalize text-slate-700 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10">
            {months.map((month) => <option key={month.value} value={month.value}>{month.label}</option>)}
          </select>
        </label>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <ReportStat label="Jami kirim" amount={income} tone="green" />
        <ReportStat label="Jami chiqim" amount={expenses} tone="rose" />
        <ReportStat label="Sof natija" amount={balance} tone={balance >= 0 ? 'dark' : 'rose'} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="m-0 text-base font-bold text-slate-900">Kirim va chiqim</h2>
          <p className="mb-0 mt-1 text-xs text-slate-500">Tanlangan oy bo‘yicha taqqoslash</p>
          <div className="mt-8 space-y-7">
            <ReportBar label="Kirim" amount={income} max={maxCashFlow} tone="green" />
            <ReportBar label="Chiqim" amount={expenses} max={maxCashFlow} tone="rose" />
          </div>
          <p className="mb-0 mt-8 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
            {income ? `Daromadning ${Math.max(0, Math.round((balance / income) * 100))}% qismi xarajatlardan keyin qoldi.` : 'Tanlangan oyda daromad yozuvlari yo‘q.'}
          </p>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h2 className="m-0 text-base font-bold text-slate-900">Xarajatlar tarkibi</h2>
            <p className="mb-0 mt-1 text-xs text-slate-500">Kategoriyalar bo‘yicha kamayish tartibida</p>
          </div>
          {categories.length ? (
            <ul className="m-0 divide-y divide-slate-100 p-0">
              {categories.map(([category, amount], index) => (
                <li key={category} className="px-5 py-4 sm:px-6">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-700">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${['bg-emerald-600', 'bg-amber-500', 'bg-rose-500', 'bg-sky-600', 'bg-violet-500'][index % 5]}`} />
                      <span className="truncate">{category}</span>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800">{formatMoney(amount)}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${['bg-emerald-600', 'bg-amber-500', 'bg-rose-500', 'bg-sky-600', 'bg-violet-500'][index % 5]}`} style={{ width: `${(amount / maxCategory) * 100}%` }} />
                  </div>
                  <p className="mb-0 mt-1.5 text-right text-[10px] text-slate-400">{expenses ? Math.round((amount / expenses) * 100) : 0}% jami chiqimdan</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 px-5 py-12 text-center text-sm text-slate-400">Tanlangan oyda xarajatlar yo‘q.</p>
          )}
        </section>
      </div>
    </section>
  );
}

function ReportStat({ label, amount, tone }) {
  const color = tone === 'green' ? 'text-emerald-700' : tone === 'rose' ? 'text-rose-600' : 'text-slate-900';
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="m-0 text-xs font-semibold text-slate-500">{label}</p>
      <p className={`mb-0 mt-3 break-words text-xl font-extrabold tracking-tight ${color}`}>{formatMoney(amount)}</p>
    </article>
  );
}

function ReportBar({ label, amount, max, tone }) {
  const color = tone === 'green' ? 'bg-emerald-600' : 'bg-rose-500';
  const text = tone === 'green' ? 'text-emerald-700' : 'text-rose-600';
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-600">{label}</span>
        <span className={`text-xs font-bold ${text}`}>{formatMoney(amount)}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${amount ? Math.max(2, (amount / max) * 100) : 0}%` }} />
      </div>
    </div>
  );
}