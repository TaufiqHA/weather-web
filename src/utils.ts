export function convertTemp(tempC: number, unit: 'C' | 'F') {
  return unit === 'F' ? Math.round(tempC * 9 / 5 + 32) : Math.round(tempC);
}

export function convertWind(kmh: number, unit: 'C' | 'F') {
  if (unit === 'F') return Math.round(kmh * 0.621371) + ' mph';
  return Math.round(kmh) + ' km/h';
}

export function getWeatherInfo(code: number, isDay: number = 1): { text: string, icon: string } {
  const isNight = isDay === 0;
  switch (code) {
    case 0: return { text: 'Cerah', icon: isNight ? '🌙' : '☀️' };
    case 1:
    case 2: return { text: 'Cerah Berawan', icon: isNight ? '☁️' : '⛅' };
    case 3: return { text: 'Mendung', icon: '☁️' };
    case 45:
    case 48: return { text: 'Kabut', icon: '🌫️' };
    case 51:
    case 53:
    case 55: return { text: 'Gerimis', icon: '🌦️' };
    case 56:
    case 57: return { text: 'Gerimis Beku', icon: '🌧️' };
    case 61: return { text: 'Hujan Ringan', icon: '🌧️' };
    case 63: return { text: 'Hujan Sedang', icon: '🌧️' };
    case 65: return { text: 'Hujan Lebat', icon: '🌧️' };
    case 66:
    case 67: return { text: 'Hujan Beku', icon: '🌧️' };
    case 71:
    case 73:
    case 75:
    case 77: return { text: 'Salju', icon: '❄️' };
    case 80:
    case 81:
    case 82: return { text: 'Hujan Deras', icon: '🌧️' };
    case 85:
    case 86: return { text: 'Hujan Salju', icon: '❄️' };
    case 95: return { text: 'Badai Petir', icon: '⛈️' };
    case 96:
    case 99: return { text: 'Badai Petir & Es', icon: '⛈️' };
    default: return { text: 'Tidak Diketahui', icon: '❓' };
  }
}

export function getBgClass(code: number, isDay: number = 1) {
  if (isDay === 0) return 'from-slate-900 to-slate-800 text-white';
  // clear
  if (code === 0 || code === 1) return 'from-yellow-100 to-sky-200 text-gray-900';
  // clouds
  if (code === 2 || code === 3) return 'from-slate-200 to-slate-300 text-gray-900';
  // rain/drizzle
  if (code >= 51 && code <= 67) return 'from-blue-100 to-indigo-100 text-gray-900';
  // rain showers / storm
  if (code >= 80 && code <= 99) return 'from-blue-200 to-indigo-300 text-gray-900';
  // snow/fog
  return 'from-gray-100 to-gray-200 text-gray-900';
}

export function formatTime(dateString: string) {
  return new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(dateString));
}

export function formatDayName(dateString: string, index: number) {
  if (index === 0) return 'Hari ini';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(date);
}

export function getAqiLabel(aqi: number) {
  if (aqi <= 20) return 'Sangat Baik';
  if (aqi <= 40) return 'Baik';
  if (aqi <= 60) return 'Sedang';
  if (aqi <= 80) return 'Buruk';
  if (aqi <= 100) return 'Sangat Buruk';
  return 'Berbahaya';
}
