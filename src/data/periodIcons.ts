/**
 * Iconos de período del día — sol/luna según la hora
 */

const ICONS_BASE = '/weather-icons';

export type PeriodType = 'night' | 'morning' | 'day' | 'evening';

const PERIOD_ICONS: Record<PeriodType, string> = {
  night: `${ICONS_BASE}/clear_night.svg`,
  morning: `${ICONS_BASE}/partly_cloudy_day.svg`,
  day: `${ICONS_BASE}/clear_day.svg`,
  evening: `${ICONS_BASE}/mostly_cloudy_day.svg`,
};

export function getPeriodDayIcon(period: PeriodType): string {
  return PERIOD_ICONS[period] ?? PERIOD_ICONS.day;
}
