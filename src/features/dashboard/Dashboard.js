import React, { useEffect, useRef } from 'react';
import { formatMoney, formatDate, escapeHtml } from '../../utils/formatCurrency.js';

const categoryColors = ['bg-emerald-600', 'bg-amber-500', 'bg-rose-500', 'bg-sky-600', 'bg-violet-500'];

function createDashboardElement({ transactions = [], onNavigate }) {
  const section = document.createElement('section');
  section.className = 'space-y-6';

  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthName = new Intl.DateTimeFormat('uz-UZ', { month: 'long', year: 'numeric' }).format(now);
  const monthly = transactions.filter((item) => String(item.date).startsWith(monthKey));
  const income = monthly
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = monthly
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const balance = income - expenses;
  const savingsRate = income ? Math.max(0, Math.round((balance / income) * 100)) : 0;
  const isDemoData = transactions.length > 0 && transactions.every((item) => String(item.id).startsWith('demo-'));
  const categoryGroups = Object.entries(
    monthly
      .filter((item) => item.type === 'expense')
      .reduce((groups, item) => {
        (groups[item.category] ||= []).push(item);
        return groups;
      }, {}),
  )
    .map(([name, items]) => ({
      name,
      items: items.sort((first, second) => new Date(second.date) - new Date(first.date)),
      amount: items.reduce((sum, item) => sum + Number(item.amount), 0),
    }))
    .sort((first, second) => second.amount - first.amount)
    .slice(0, 5);
  const maxCategory = Math.max(...categoryGroups.map((group) => group.amount), 1);
  const recent = [...monthly]
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 5);

  section.innerHTML = `
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Shaxsiy moliya</p>
        <h1 class="m-0 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Xayrli kun!</h1>
        <p class="mb-0 mt-2 text-sm text-slate-500">Mana ${escapeHtml(monthName)} oyi bo'yicha moliyaviy holatingiz.</p>
      </div>
      <div class="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold capitalize text-slate-600">${escapeHtml(monthName)}</div>
    </header>

    ${isDemoData ? `
      <div class="flex items-start gap-3 rounded-lg border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-xs leading-5 text-emerald-900">
        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold">i</span>
        <p class="m-0">Bu namuna ma'lumotlar. O'zingizning kirim va xarajatlaringizni kiritib, ularni o'zgartirishingiz mumkin.</p>
      </div>
    ` : ''}

    <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      ${summaryCard('Jami balans', balance, 'Kirimdan xarajatlar ayrilgani', 'dark')}
      ${summaryCard('Shu oy kirimlari', income, 'Olingan jami mablag’', 'green')}
      ${summaryCard('Shu oy xarajatlari', expenses, 'Sarflangan jami mablag’', 'rose')}
      <article class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div class="flex items-center justify-between">
          <p class="m-0 text-xs font-semibold text-slate-500">Tejash ulushi</p>
          <span class="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">OYLIK</span>
        </div>
        <p class="mb-0 mt-4 text-2xl font-bold tracking-tight text-slate-900">${savingsRate}%</p>
        <p class="mb-0 mt-1 text-[10px] text-slate-500">Kirimdan qolgan qism</p>
      </article>
    </div>

    <div class="grid gap-5 xl:grid-cols-[1.05fr_1fr]">
      <section class="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="m-0 text-base font-bold text-slate-900">Oylik pul oqimi</h2>
            <p class="mb-0 mt-1 text-xs text-slate-500">Kirim va chiqim taqqoslanishi</p>
          </div>
          <span class="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">${escapeHtml(monthName)}</span>
        </div>
        <div class="mt-8 space-y-7">
          ${monthlyBar('Kirim', income, Math.max(income, expenses, 1), 'bg-emerald-600', 'text-emerald-700')}
          ${monthlyBar('Chiqim', expenses, Math.max(income, expenses, 1), 'bg-rose-500', 'text-rose-600')}
        </div>
        <div class="mt-7 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <span class="font-medium text-slate-500">Oy yakunidagi farq</span>
          <span class="font-bold ${balance >= 0 ? 'text-emerald-700' : 'text-rose-600'}">${formatMoney(balance)}</span>
        </div>
      </section>

      <section class="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="m-0 text-base font-bold text-slate-900">Xarajatlar qayerga ketdi?</h2>
            <p class="mb-0 mt-1 text-xs text-slate-500">Kategoriya va aniq xarajatlar</p>
          </div>
          <span class="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">${categoryGroups.length} ta</span>
        </div>
        ${categoryGroups.length ? `
          <div class="mt-5 max-h-[360px] space-y-4 overflow-y-auto pr-1">
            ${categoryGroups.map((group, index) => `
              <article class="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                <div class="mb-2 flex items-center justify-between gap-3">
                  <div class="flex min-w-0 items-center gap-2">
                    <span class="h-2 w-2 shrink-0 rounded-full ${categoryColors[index]}" aria-hidden="true"></span>
                    <h3 class="m-0 truncate text-xs font-semibold text-slate-700">${escapeHtml(group.name)}</h3>
                    <span class="text-[10px] text-slate-400">${group.items.length}</span>
                  </div>
                  <span class="whitespace-nowrap text-xs font-bold text-slate-800">${formatMoney(group.amount)}</span>
                </div>
                <div class="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div class="h-full rounded-full ${categoryColors[index]}" style="width:${Math.max(5, (group.amount / maxCategory) * 100)}%"></div>
                </div>
                <div class="mt-2 space-y-1">
                  ${group.items.slice(0, 2).map((item) => `
                    <div class="flex items-center justify-between gap-3 pl-4 text-[10px]">
                      <span class="min-w-0 truncate text-slate-500">${escapeHtml(item.note || item.category)} · ${formatDate(item.date)}</span>
                      <span class="whitespace-nowrap font-medium text-slate-600">${formatMoney(item.amount)}</span>
                    </div>
                  `).join('')}
                  ${group.items.length > 2 ? `<p class="mb-0 ml-4 mt-1 text-[10px] font-medium text-emerald-700">Yana ${group.items.length - 2} ta xarajat</p>` : ''}
                </div>
              </article>
            `).join('')}
          </div>
        ` : `<div class="flex min-h-[190px] items-center justify-center text-center text-xs text-slate-400">Bu oy xarajatlar kiritilmagan.</div>`}
      </section>
    </div>

    <section class="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 class="m-0 text-base font-bold text-slate-900">Oxirgi tranzaksiyalar</h2>
          <p class="mb-0 mt-1 text-xs text-slate-500">Shu oydagi so'nggi yozuvlaringiz</p>
        </div>
        <button data-action="all-transactions" class="rounded-lg px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50">Barchasini ko'rish →</button>
      </div>
      ${recent.length ? `
        <ul class="m-0 divide-y divide-slate-100 p-0">
          ${recent.map((item) => {
            const isIncome = item.type === 'income';
            const label = item.note || item.category || 'Tranzaksiya';
            return `
              <li class="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isIncome ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'} text-[10px] font-bold">${escapeHtml(String(item.category || 'T').slice(0, 2).toUpperCase())}</span>
                <div class="min-w-0 flex-1">
                  <p class="m-0 truncate text-xs font-semibold text-slate-800">${escapeHtml(label)}</p>
                  <p class="mb-0 mt-1 truncate text-[10px] text-slate-500">${escapeHtml(item.category)} · ${formatDate(item.date)}</p>
                </div>
                <span class="whitespace-nowrap text-xs font-bold ${isIncome ? 'text-emerald-700' : 'text-slate-800'}">${isIncome ? '+' : '−'}${formatMoney(item.amount)}</span>
              </li>
            `;
          }).join('')}
        </ul>
      ` : `<div class="px-5 py-10 text-center text-xs text-slate-500">Tranzaksiyalar hali yo'q.</div>`}
    </section>
  `;

  section.querySelector('[data-action="all-transactions"]')?.addEventListener('click', () => onNavigate?.('transactions'));
  return section;
}

export function Dashboard(props) {
  const mountRef = useRef(null);

  useEffect(() => {
    const element = createDashboardElement(props);
    const mount = mountRef.current;
    mount.replaceChildren(element);
    return () => mount.replaceChildren();
  }, [props.transactions, props.onNavigate]);

  return <div ref={mountRef} />;
}

function summaryCard(label, amount, note, tone) {
  const styles = {
    dark: 'border-emerald-900 bg-emerald-900 text-white',
    green: 'border-emerald-100 bg-white text-emerald-700',
    rose: 'border-rose-100 bg-white text-rose-600',
  };
  const muted = tone === 'dark' ? 'text-emerald-100/70' : 'text-slate-500';
  return `
    <article class="rounded-xl border p-4 sm:p-5 ${styles[tone]}">
      <p class="m-0 text-xs font-semibold ${muted}">${label}</p>
      <p class="mb-0 mt-4 break-words text-xl font-bold tracking-tight sm:text-2xl">${formatMoney(amount)}</p>
      <p class="mb-0 mt-1 text-[10px] ${muted}">${note}</p>
    </article>
  `;
}

function monthlyBar(label, amount, maxAmount, barColor, textColor) {
  const width = amount ? Math.max(2, (amount / maxAmount) * 100) : 0;
  return `
    <div>
      <div class="mb-2 flex items-center justify-between gap-3">
        <span class="text-xs font-semibold text-slate-600">${label}</span>
        <span class="text-xs font-bold ${textColor}">${formatMoney(amount)}</span>
      </div>
      <div class="h-3 overflow-hidden rounded-full bg-slate-100">
        <div class="h-full rounded-full ${barColor} transition-all" style="width:${width}%"></div>
      </div>
    </div>
  `;
}