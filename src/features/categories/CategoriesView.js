import React from 'react';
import { formatMoney } from '../../utils/formatCurrency';

export function CategoriesView({ transactions = [] }) {
  const monthKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const groups = Object.values(transactions.reduce((result, item) => {
    const key = `${item.type}:${item.category}`;
    if (!result[key]) result[key] = { name: item.category, type: item.type, count: 0, monthTotal: 0, allTotal: 0 };
    result[key].count += 1;
    result[key].allTotal += Number(item.amount) || 0;
    if (String(item.date).startsWith(monthKey)) result[key].monthTotal += Number(item.amount) || 0;
    return result;
  }, {})).sort((first, second) => second.monthTotal - first.monthTotal);

  const expenseGroups = groups.filter((group) => group.type === 'expense');
  const incomeGroups = groups.filter((group) => group.type === 'income');

  return (
    <section className="space-y-7">
      <header>
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Tasnif va tahlil</p>
        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-slate-900">Kategoriyalar</h1>
        <p className="mb-0 mt-2 text-sm text-slate-500">Pul qaysi yo‘nalishlardan kelayotgani va qayerga sarflanayotganini ko‘ring.</p>
      </header>

      <div className="grid gap-5 xl:grid-cols-2">
        <CategoryGroup title="Xarajat kategoriyalari" groups={expenseGroups} type="expense" />
        <CategoryGroup title="Daromad manbalari" groups={incomeGroups} type="income" />
      </div>
    </section>
  );
}

function CategoryGroup({ title, groups, type }) {
  const isIncome = type === 'income';
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h2 className="m-0 text-base font-bold text-slate-900">{title}</h2>
        <span className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-500">{groups.length} ta</span>
      </div>
      {groups.length ? (
        <ul className="m-0 divide-y divide-slate-100 p-0">
          {groups.map((group, index) => (
            <li key={`${group.type}-${group.name}`} className="flex items-center gap-3 px-5 py-4">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${isIncome ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}`}>
                {String(group.name).slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-sm font-semibold text-slate-800">{group.name}</p>
                <p className="mb-0 mt-1 text-[11px] text-slate-500">{group.count} ta yozuv · jami {formatMoney(group.allTotal)}</p>
              </div>
              <div className="text-right">
                <p className={`m-0 whitespace-nowrap text-sm font-bold ${isIncome ? 'text-emerald-700' : 'text-slate-800'}`}>{formatMoney(group.monthTotal)}</p>
                <p className="mb-0 mt-1 text-[10px] text-slate-400">shu oy</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 px-5 py-12 text-center text-sm text-slate-400">Hozircha ma’lumot yo‘q.</p>
      )}
    </section>
  );
}