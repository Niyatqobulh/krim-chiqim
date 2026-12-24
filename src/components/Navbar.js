import React from 'react';

export function Navbar({ activeTab = 'transactions', onNavigate, onAddClick }) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-3a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
        </svg>
      ),
    },
    {
      id: 'transactions',
      label: 'Tranzaksiyalar',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      ),
    },
    {
      id: 'budgets',
      label: 'Byudjetlar',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 19V5m0 14h16M7 15l3-4 3 2 5-7" />
        </svg>
      ),
    },
    {
      id: 'categories',
      label: 'Kategoriyalar',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h7v7H4zM15 6h5v5h-5zM15 15h5v5h-5zM4 16h7v4H4z" />
        </svg>
      ),
    },
    {
      id: 'reports',
      label: 'Hisobotlar',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 19V9m7 10V5m7 14v-7M3 19h18" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between p-5">
      <div>
        {/* Logo */}
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 mb-8 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-emerald-600/20 group-hover:scale-105 transition">
            $
          </div>
          <div className="text-left">
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Expense<span className="text-emerald-600">Track</span>
            </span>
            <p className="text-[11px] font-medium text-slate-400 leading-none mt-0.5">
              Shaxsiy moliya
            </p>
          </div>
        </button>

        {/* Menyu */}
        <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Asosiy menyu
        </p>
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 shadow-xs ring-1 ring-emerald-200/70'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={isActive ? 'text-emerald-600' : 'text-slate-400'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Tezkor qo'shish tugmasi */}
        <button
          onClick={onAddClick}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span className="text-lg leading-none">+</span>
          <span>Yangi tranzaksiya</span>
        </button>
      </div>

      {/* Pastki ixcham ma'lumot kartasi */}
      <div className="hidden lg:block mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
        <p className="text-xs font-semibold text-slate-800">Moliyaviy intizom</p>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Har kungi mayda xarajatlarni kiritib boring — oy oxirida aniq natijani ko'rasiz.
        </p>
      </div>
    </aside>
  );
}