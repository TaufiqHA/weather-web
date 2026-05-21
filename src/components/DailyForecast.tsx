import { WeatherData } from '../types';
import { convertTemp, formatDayName, getWeatherInfo } from '../utils';

type Props = {
  weather: WeatherData;
  unit: 'C' | 'F';
};

export default function DailyForecast({ weather, unit }: Props) {
  const { time, weatherCode, tempMax, tempMin } = weather.daily;
  // Usually Open-Meteo daily arrays are 7 days
  
  return (
    <div className="px-4 pb-6">
      <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 px-1">Prakiraan 7 Hari</h2>
      <div className="bg-white dark:bg-[#1C1F2A] rounded-2xl border border-gray-100 dark:border-slate-800/60 p-4 shadow-sm">
        <div className="flex flex-col">
          {time.map((dateStr, i) => {
            const { icon } = getWeatherInfo(weatherCode[i], 1); // 1 for daytime icons in daily
            return (
              <div 
                key={dateStr} 
                className={`flex items-center justify-between py-3 ${i !== time.length - 1 ? 'border-b border-gray-100 dark:border-slate-800/60' : ''}`}
              >
                <div className={`w-28 text-sm ${i === 0 ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-600 dark:text-gray-400'}`}>
                  {formatDayName(dateStr, i)}
                </div>
                <div className="text-xl w-8 text-center">{icon}</div>
                <div className="flex gap-3 text-sm flex-1 justify-end">
                  <span className="font-semibold text-gray-900 dark:text-gray-100 w-8 text-right">
                    {convertTemp(tempMax[i], unit)}°
                  </span>
                  <span className="text-gray-400 dark:text-gray-500 w-8 text-right">
                    {convertTemp(tempMin[i], unit)}°
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
