export function Footer() {
  const footer = document.createElement('footer');
  footer.className = 'bg-white border-t border-slate-200 mt-auto';

  footer.innerHTML = `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
      <p>&copy; ${new Date().getFullYear()} ExpenseTrack. Barcha huquqlar himoyalangan.</p>
      <p>Shaxsiy moliyani boshqarish tizimi</p>
    </div>
  `;

  return footer;
}