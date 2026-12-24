export function Sidebar({ activeTab = 'dashboard', onNavigate, onAddClick }) {
  const sidebar = document.createElement('aside');
  sidebar.className = 'hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-7 lg:flex';
  sidebar.innerHTML = `
    <button data-nav="dashboard" class="flex items-center gap-3 px-2 text-left">
      <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-lg font-bold text-white">$</span>
      <span class="text-lg font-bold tracking-tight text-slate-900">Expense<span class="text-emerald-600">Track</span></span>
    </button>
    <p class="mb-2 mt-12 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Asosiy menyu</p>
    <nav class="space-y-1">
      <button data-nav="dashboard" class="${navItemClass(activeTab === 'dashboard')}">
        <span class="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[10px] font-bold text-emerald-700">01</span>
        Dashboard
      </button>
      <button data-nav="transactions" class="${navItemClass(activeTab === 'transactions')}">
        <span class="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[10px] font-bold text-emerald-700">02</span>
        Tranzaksiyalar
      </button>
    </nav>
    <button data-action="add-transaction" class="mt-6 w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
      <span class="mr-2 text-lg leading-none">+</span> Yangi tranzaksiya
    </button>
    <div class="mt-auto rounded-xl bg-slate-50 p-4">
      <div class="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>Saqlash holati</span><span class="h-2 w-2 rounded-full bg-emerald-500"></span>
      </div>
      <p class="mb-0 mt-2 text-xs font-medium text-slate-700">Ma'lumotlar qurilmada</p>
      <p class="mb-0 mt-1 text-[11px] leading-5 text-slate-500">Brauzer xotirasida saqlanadi.</p>
    </div>
  `;

  sidebar.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => onNavigate?.(button.dataset.nav));
  });
  sidebar.querySelector('[data-action="add-transaction"]').addEventListener('click', () => onAddClick?.());

  return sidebar;
}

function navItemClass(isActive) {
  const base = 'flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition';
  return isActive
    ? `${base} bg-emerald-50 font-semibold text-emerald-800`
    : `${base} font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900`;
}