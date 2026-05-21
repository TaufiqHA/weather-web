import { useState, useEffect } from 'react';
import { Location, WeatherData } from './types';
import { fetchWeather } from './api';
import { useLocalStorage } from './hooks/useLocalStorage';
import SearchBar from './components/SearchBar';
import WeatherHero from './components/WeatherHero';
import WeatherStats from './components/WeatherStats';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import FavoritesList from './components/FavoritesList';

const DEFAULT_LOCATION: Location = {
  id: 1642911,
  name: "Jakarta",
  latitude: -6.2146,
  longitude: 106.8451,
  country: "Indonesia",
  admin1: "Jakarta"
};

export default function App() {
  const [favorites, setFavorites] = useLocalStorage<Location[]>('weather-favs', []);
  const [unit, setUnit] = useLocalStorage<'C' | 'F'>('weather-unit', 'C');
  const [currentLocation, setCurrentLocation] = useLocalStorage<Location>('weather-last-loc', DEFAULT_LOCATION);
  
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchWeather(currentLocation.latitude, currentLocation.longitude)
      .then(data => {
        if (active) {
          setWeather(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [currentLocation]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Browser tidak mendukung geolokasi");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCurrentLocation({
          id: Date.now(),
          name: "Lokasi Terkini",
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          country: ""
        });
      },
      (err) => {
        alert("Gagal mendapatkan lokasi. Pastikan izin lokasi diaktifkan.");
        setLoading(false);
      }
    );
  };

  const isFav = favorites.some(f => f.id === currentLocation.id);
  
  const toggleFavorite = () => {
    if (isFav) {
      setFavorites(favorites.filter(f => f.id !== currentLocation.id));
    } else {
      setFavorites([...favorites, currentLocation].slice(-5)); // max 5
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F1117] flex justify-center text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-200 dark:selection:bg-blue-900 transition-colors duration-300">
      <div className="w-full max-w-[560px] bg-white dark:bg-[#151722] min-h-screen relative shadow-[0_0_40px_rgba(0,0,0,0.03)] dark:shadow-[0_0_40px_rgba(0,0,0,0.2)]">
        
        <SearchBar 
          onSelect={setCurrentLocation}
          onLocateMe={handleLocateMe}
          unit={unit}
          onToggleUnit={() => setUnit(u => u === 'C' ? 'F' : 'C')}
        />

        {offline && (
          <div className="bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs px-4 py-2 text-center">
            Kamu sedang offline. Data mungkin tidak terkini.
          </div>
        )}

        {error && !weather && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            <p>{error}</p>
            <button 
              onClick={() => setCurrentLocation({...currentLocation})}
              className="mt-4 px-4 py-2 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-100 transition"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {loading && !weather ? (
          <div className="p-8 space-y-6 animate-pulse">
            <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
            <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl mx-4"></div>
            <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl mx-4"></div>
          </div>
        ) : weather ? (
          <div className="fade-in">
            <WeatherHero 
              location={currentLocation}
              weather={weather}
              unit={unit}
              isFavorite={isFav}
              onToggleFavorite={toggleFavorite}
            />
            <WeatherStats weather={weather} unit={unit} />
            <HourlyForecast weather={weather} unit={unit} />
            <DailyForecast weather={weather} unit={unit} />
            <FavoritesList 
              favorites={favorites} 
              onSelect={setCurrentLocation}
              onRemove={(id) => setFavorites(favorites.filter(f => f.id !== id))}
            />
          </div>
        ) : null}

      </div>
    </div>
  );
}
