import { Star } from 'lucide-react';
import { Location, WeatherData } from '../types';
import { convertTemp, getBgClass, getWeatherInfo } from '../utils';

type Props = {
  location: Location;
  weather: WeatherData;
  unit: 'C' | 'F';
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function WeatherHero({ location, weather, unit, isFavorite, onToggleFavorite }: Props) {
  const { current } = weather;
  const { text, icon } = getWeatherInfo(current.weatherCode, current.isDay);
  
  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  }).format(new Date());

  const bgGradient = getBgClass(current.weatherCode, current.isDay);

  return (
    <div className={`m-4 rounded-3xl p-6 bg-gradient-to-b ${bgGradient} shadow-sm relative overflow-hidden transition-colors duration-500`}>
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div>
          <h1 className="text-xl font-semibold flex items-center gap-2">
            {location.name}
            {location.country && <span className="text-sm opacity-80 font-normal">{location.country}</span>}
          </h1>
          <p className="text-sm opacity-80 mt-0.5">{formattedDate}</p>
        </div>
        <button
          onClick={onToggleFavorite}
          className="p-2 -mr-2 rounded-full hover:bg-black/5 "
          aria-label={isFavorite ? "Hapus dari favorit" : "Simpan ke favorit"}
        >
          <Star className={`w-5 h-5 transition-colors ${isFavorite ? 'fill-current text-yellow-500' : 'text-current opacity-60'}`} />
        </button>
      </div>

      <div className="mt-8 flex flex-col items-center relative z-10">
        <div className="text-6xl mb-4 drop-shadow-sm">{icon}</div>
        <div className="font-bold text-[5rem] leading-none tracking-tighter mb-2">
          {convertTemp(current.temp, unit)}°
        </div>
        <div className="text-lg font-medium opacity-90">{text}</div>
        <div className="text-sm opacity-80 mt-1">
          Terasa seperti {convertTemp(current.feelsLike, unit)}°
        </div>
      </div>
    </div>
  );
}
