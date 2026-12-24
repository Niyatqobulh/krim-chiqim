import React, { useState } from 'react';

const categories = {
  expense: ['Oziq-ovqat', 'Uy-joy', 'Kommunal', 'Transport', 'Kafe', 'Ta’lim', 'Salomatlik', 'Aloqa', 'Boshqa'],
  income: ['Maosh', 'Qo‘shimcha daromad', 'Biznes', 'Investitsiya', 'Sovg‘a', 'Boshqa'],
};

function localDateValue() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function TransactionForm({ onSubmit, onClose }) {
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState(categories.expense[0]);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(localDateValue);
  const isIncome = type === 'income';

  function changeType(nextType) {
    setType(nextType);
    setCategory(categories[nextType][0]);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0 || !note.trim()) return;
    onSubmit?.({ type, category, note: note.trim(), amount: numericAmount, date });
  }

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="transaction-form-title"
      className="max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
    >
      <header className="flex items-start justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Moliya nazorati</p>
          <h2 id="transaction-form-title" className="m-0 text-xl font-bold tracking-tight text-slate-900">Yangi tranzaksiya</h2>
          <p className="mb-0 mt-1 text-xs text-slate-500">Ma'lumotlarni kiriting va saqlang.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Yopish" className="grid h-9 w-9 place-items-center rounded-lg text-xl leading-none text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">&times;</button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            aria-pressed={!isIncome}
            onClick={() => changeType('expense')}
            className={`flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition ${!isIncome ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <span className="text-base">−</span> Chiqim
          </button>
          <button
            type="button"
            aria-pressed={isIncome}
            onClick={() => changeType('income')}
            className={`flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition ${isIncome ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <span className="text-base">+</span> Kirim
          </button>
        </div>

        <label className={`block rounded-xl border p-4 transition-colors ${isIncome ? 'border-emerald-100 bg-emerald-50/50 focus-within:border-emerald-400' : 'border-rose-100 bg-rose-50/40 focus-within:border-rose-300'}`}>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Kiritiladigan summa</span>
          <span className="mt-1 flex items-center gap-2">
            <input
              autoFocus
              name="amount"
              type="number"
              min="1"
              step="1"
              required
              inputMode="numeric"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0"
              className="w-full min-w-0 border-0 bg-transparent p-0 text-3xl font-bold tracking-tight text-slate-900 outline-none placeholder:text-slate-300"
              aria-label="Summa, so'm"
            />
            <span className="shrink-0 text-sm font-semibold text-slate-500">so'm</span>
          </span>
          <span className="mt-3 flex flex-wrap gap-2">
            {[
              { label: '100 ming', value: 100000 },
              { label: '500 ming', value: 500000 },
              { label: '1 mln', value: 1000000 },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setAmount(String(preset.value))}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                {preset.label}
              </button>
            ))}
          </span>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Kategoriya">
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="transaction-input">
              {categories[type].map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Sana">
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="transaction-input" />
          </Field>
        </div>

        <Field label="Nima uchun?">
          <input
            required
            maxLength="80"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={isIncome ? 'Masalan, oylik maosh' : 'Masalan, haftalik bozor'}
            className="transaction-input"
          />
        </Field>

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">Bekor qilish</button>
          <button type="submit" className={`h-11 rounded-lg px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 ${isIncome ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-slate-900 hover:bg-slate-800'}`}>
            {isIncome ? 'Kirimni saqlash' : 'Xarajatni saqlash'}
          </button>
        </footer>
      </form>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
      {children}
    </label>
  );
}