export function formatMoney(amount) {
  return `${new Intl.NumberFormat('uz-UZ').format(Number(amount) || 0)} so'm`;
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}