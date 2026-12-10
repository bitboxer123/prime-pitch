const TIME_ZONE = 'Europe/Kiev';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', timeZone: TIME_ZONE });
const timeFormatter = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });

export function formatMatchDate(isoDate: string) {
  return dateFormatter.format(new Date(isoDate)).replace('.', '');
}

export function formatMatchTime(isoDate: string) {
  return timeFormatter.format(new Date(isoDate));
}

export function formatStatValue(value: number, format: 'number' | 'percent' | 'decimal' = 'number') {
  if (format === 'percent') return `${value}%`;
  if (format === 'decimal') return value.toFixed(2);
  return String(value);
}

export function formatSigned(value: number) {
  return value > 0 ? `+${value}` : String(value);
}
