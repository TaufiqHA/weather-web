import { WeatherData } from '../types';
import { convertTemp, formatTime, getWeatherInfo } from '../utils';

type Props = {
  weather: WeatherData;
  unit: 'C' | 'F';
};

export default function HourlyForecast({ weather, unit }: Props) {
  const now = new Date();
  const currTime = now.getTime();
  
  let startIndex = 0;
  for (let i = 0; i < weather.hourly.time.length; i++) {
    if (new Date(weather.hourly.time[i]).getTime() > currTime - 3600000) {
      startIndex = i;
      break;
    }
  }

  const hours = [];
  for (let i = startIndex; i < startIndex + 24 && i < weather.hourly.time.length; i++) {
    hours.push({
      timeObj: new Date(weather.hourly.time[i]),
      timeStr: weather.hourly.time[i],
      temp: weather.hourly.temp[i],
      code: weather.hourly.weatherCode[i],
      isDay: weather.hourly.isDay?.[i] ?? 1,
      isNow: i === startIndex
    });
  }

  return (
    <div className="px-4 py-4">
      <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 px-1">Prakiraan Hari Ini</h2>
      <div className="flex overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide gap-3 items-stretch snap-x">
        {hours.map((hour, i) => {
          const { icon } = getWeatherInfo(hour.code, hour.isDay);
          return (
            <div 
              key={hour.timeStr} 
              className={`flex-none w-[68px] rounded-2xl flex flex-col items-center py-3 snap-center border ${
                hour.isNow 
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/50' 
                  : 'bg-white dark:bg-[#1C1F2A] border-gray-100 dark:border-slate-800/60'
              } shadow-sm`}
            >
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                {hour.isNow ? 'Sekarang' : formatTime(hour.timeStr)}
              </div>
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {convertTemp(hour.temp, unit)}°
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
