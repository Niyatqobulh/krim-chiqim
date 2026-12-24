import React, { useState } from 'react';
import { formatMoney, formatDate } from '../../utils/formatCurrency';

export function TransactionsView({ transactions = [], onDelete, onAddClick }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const totals = transactions.reduce(
    (acc, item) => {
      if (item.type === 'income') acc.income += Number(item.amount) || 0;
      else acc.expense += Number(item.amount) || 0;
      return acc;
    },
    { income: 0, expense: 0 }
  );
  const balance = totals.income - totals.expense;

  const filtered = transactions.filter((item) => {
    const matchesType = filter === 'all' || item.type === filter;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.note?.toLowerCase().includes(query) ||
      item.category?.toLowerCase().includes(query);
    return matchesType && matchesSearch;
  });

  const filterBtn = (type) =>
    filter === type
      ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white shadow-xs transition cursor-pointer'
      : 'px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition cursor-pointer';

  return (
    <div className="space-y-7">
      {/* Yuqori sarlavha */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Hisob-kitoblar
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mt-2">
            Tranzaksiyalar
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kirim va chiqimlaringizni ko'ring, qidiring va boshqaring.
          </p>
        </div>

        <button
          onClick={onAddClick}
          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>+</span>
          <span>Yangi tranzaksiya</span>
        </button>
      </div>

      {/* 3 ta statistika kartasi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Kirim */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Shu oy kirimlari</p>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7m0 0H8m9 0v9" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 mt-3 tabular-nums">
            +{formatMoney(totals.income)}
          </p>
        </div>

        {/* Chiqim */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Shu oy chiqimlari</p>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 7L7 17m0 0h9m-9 0V8" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-extrabold text-rose-600 mt-3 tabular-nums">
            -{formatMoney(totals.expense)}
          </p>
        </div>

        {/* Qoldiq */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-300">Shu oy qoldiq</p>
            <div className="w-9 h-9 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-extrabold mt-3 tabular-nums">
            {formatMoney(balance)}
          </p>
        </div>
      </div>

      {/* Barcha tranzaksiyalar bloki */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Qidiruv va filtrlar paneli */}
        <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Barcha tranzaksiyalar</h2>
            <p className="text-xs text-slate-500 mt-0.5">{filtered.length} ta yozuv</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Qidiruv inputi */}
            <div className="relative">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nomi yoki kategoriya..."
                className="w-full sm:w-60 pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 focus:border-emerald-500 transition"
              />
            </div>

            {/* Segment filtr */}
            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button onClick={() => setFilter('all')} className={filterBtn('all')}>
                Barchasi
              </button>
              <button onClick={() => setFilter('income')} className={filterBtn('income')}>
                Kirimlar
              </button>
              <button onClick={() => setFilter('expense')} className={filterBtn('expense')}>
                Chiqimlar
              </button>
            </div>
          </div>
        </div>

        {/* Ro'yxat yoki bo'sh holat */}
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-slate-900">Hali tranzaksiya yo'q</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1.5 leading-relaxed">
              Birinchi kirim yoki chiqimingizni kiriting. Shu yerda barcha xarajatlaringiz va tushumlaringiz jamlanadi.
            </p>
            <button
              onClick={onAddClick}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
            >
              <span>+ Birinchi tranzaksiyani qo'shish</span>
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const isIncome = item.type === 'income';
              return (
                <li
                  key={item.id}
                  className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-rose-50 text-rose-600'
                      }`}
                    >
                      {isIncome ? '↑' : '↓'}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{item.note}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400">{formatDate(item.date)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span
                      className={`font-bold text-sm tabular-nums ${
                        isIncome ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {formatMoney(item.amount)}
                    </span>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-xs font-medium text-slate-400 hover:text-rose-600 px-2 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                    >
                      O'chirish
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}