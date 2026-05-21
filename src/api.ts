import { Location, WeatherData } from './types';

export async function searchLocations(query: string): Promise<Location[]> {
  if (query.trim().length < 2) return [];
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=id&format=json`);
  if (!res.ok) throw new Error('Gagal mencari kota');
  const data = await res.json();
  return data.results || [];
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${Math.round(lat*10000)/10000}&longitude=${Math.round(lon*10000)/10000}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`;
  const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${Math.round(lat*10000)/10000}&longitude=${Math.round(lon*10000)/10000}&current=european_aqi`;

  const [weatherRes, aqiRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(aqiUrl).catch(() => null)
  ]);

  if (!weatherRes.ok) throw new Error('Gagal mengambil data cuaca');
  const weatherData = await weatherRes.json();
  
  let aqi: number | undefined;
  if (aqiRes && aqiRes.ok) {
    const aqiData = await aqiRes.json();
    aqi = aqiData.current?.european_aqi;
  }

  const todayUv = weatherData.daily.uv_index_max?.[0] || 0;

  return {
    current: {
      temp: weatherData.current.temperature_2m,
      feelsLike: weatherData.current.apparent_temperature,
      humidity: weatherData.current.relative_humidity_2m,
      windSpeed: weatherData.current.wind_speed_10m,
      weatherCode: weatherData.current.weather_code,
      isDay: weatherData.current.is_day,
      uvIndex: todayUv
    },
    hourly: {
      time: weatherData.hourly.time,
      temp: weatherData.hourly.temperature_2m,
      weatherCode: weatherData.hourly.weather_code,
      isDay: weatherData.hourly.is_day,
    },
    daily: {
      time: weatherData.daily.time,
      weatherCode: weatherData.daily.weather_code,
      tempMax: weatherData.daily.temperature_2m_max,
      tempMin: weatherData.daily.temperature_2m_min,
    },
    timezone: weatherData.timezone,
    aqi
  };
}
