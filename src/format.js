export function formatKg(value, { space = false } = {}) {
  const number = Number(value || 0);
  return `${number.toFixed(1).replace('.', ',')}${space ? ' ' : ''}kg`;
}

export function recipeMeta(recipe) {
  return `${recipe.prep_time_minutes} min · ${recipe.difficulty_display}`;
}

const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

export function monthYear(isoDate) {
  if (!isoDate) return '';
  const [year, month] = isoDate.slice(0, 7).split('-');
  return `${MONTHS[Number(month) - 1]}/${year}`;
}

export function shortDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.slice(0, 10).split('-');
  return `${day}/${month}/${year}`;
}
