/**
 * Iconos del clima — Google Weather Icons (v4)
 * Repositorio: https://github.com/mrdarrengriffin/google-weather-icons
 */

const ICONS_BASE = '/weather-icons';

/** Mapeo de condición WMO + día/noche → archivo SVG de Google */
export const WMO_ICON_PATHS: Record<string, string> = {
  clear: `${ICONS_BASE}/clear_day.svg`,
  moon: `${ICONS_BASE}/clear_night.svg`,
  sunCloud: `${ICONS_BASE}/partly_cloudy_day.svg`,
  moonCloud: `${ICONS_BASE}/partly_cloudy_night.svg`,
  cloud: `${ICONS_BASE}/cloudy.svg`,
  cloudMoon: `${ICONS_BASE}/mostly_cloudy_night.svg`,
  cloudRain: `${ICONS_BASE}/cloudy_with_rain_light.svg`,
  cloudRainMoon: `${ICONS_BASE}/cloudy_with_rain_light.svg`,
  cloudSnow: `${ICONS_BASE}/cloudy_with_snow_light.svg`,
  cloudSnowMoon: `${ICONS_BASE}/cloudy_with_snow_light.svg`,
  fog: `${ICONS_BASE}/haze_fog_dust_smoke.svg`,
  fogMoon: `${ICONS_BASE}/haze_fog_dust_smoke.svg`,
  thunder: `${ICONS_BASE}/isolated_scattered_thunderstorms_day.svg`,
  thunderMoon: `${ICONS_BASE}/isolated_scattered_thunderstorms_night.svg`,
};

export function getWeatherIcon(code: number, isDay: number): string {
  const night = isDay === 0;
  if (code === 0 || code === 1) return night ? WMO_ICON_PATHS.moon : WMO_ICON_PATHS.clear;
  if (code === 2) return night ? WMO_ICON_PATHS.moonCloud : WMO_ICON_PATHS.sunCloud;
  if (code === 3) return night ? WMO_ICON_PATHS.cloudMoon : WMO_ICON_PATHS.cloud;
  if (code >= 45 && code <= 48) return night ? WMO_ICON_PATHS.fogMoon : WMO_ICON_PATHS.fog;
  if (code >= 51 && code <= 67) return night ? WMO_ICON_PATHS.cloudRainMoon : WMO_ICON_PATHS.cloudRain;
  if (code >= 71 && code <= 77) return night ? WMO_ICON_PATHS.cloudSnowMoon : WMO_ICON_PATHS.cloudSnow;
  if (code >= 80 && code <= 82) return night ? WMO_ICON_PATHS.cloudRainMoon : WMO_ICON_PATHS.cloudRain;
  if (code >= 95 && code <= 99) return night ? WMO_ICON_PATHS.thunderMoon : WMO_ICON_PATHS.thunder;
  return night ? WMO_ICON_PATHS.cloudMoon : WMO_ICON_PATHS.cloud;
}

export const WEATHER_ICON_LABELS: Record<string, string> = {
  clear: 'Despejado (día)',
  moon: 'Despejado (noche)',
  sunCloud: 'Parcialmente nublado (día)',
  moonCloud: 'Parcialmente nublado (noche)',
  cloud: 'Nublado (día)',
  cloudMoon: 'Nublado (noche)',
  cloudRain: 'Lluvia (día)',
  cloudRainMoon: 'Lluvia (noche)',
  cloudSnow: 'Nieve (día)',
  cloudSnowMoon: 'Nieve (noche)',
  fog: 'Niebla (día)',
  fogMoon: 'Niebla (noche)',
  thunder: 'Tormenta (día)',
  thunderMoon: 'Tormenta (noche)',
};
