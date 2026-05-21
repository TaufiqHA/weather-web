import { Wind, Droplets, Sun, Activity } from 'lucide-react';
import { WeatherData } from '../types';
import { convertWind, getAqiLabel } from '../utils';

type Props = {
  weather: WeatherData;
  unit: 'C' | 'F';
};

export default function WeatherStats({ weather, unit }: Props) {
  const { current, aqi } = weather;

  const stats = [
    {
      icon: <Wind className="w-5 h-5 text-blue-500" />,
      value: convertWind(current.windSpeed, unit),
      label: 'Angin'
    },
    {
      icon: <Droplets className="w-5 h-5 text-teal-500" />,
      value: `${Math.round(current.humidity)}%`,
      label: 'Lembap'
    },
    {
      icon: <Sun className="w-5 h-5 text-orange-500" />,
      value: `UV ${Math.round(current.uvIndex)}`,
      label: 'Index'
    }
  ];

  if (aqi !== undefined) {
    stats.push({
      icon: <Activity className="w-5 h-5 text-purple-500" />,
      value: `AQI ${aqi}`,
      label: getAqiLabel(aqi)
    });
  }

  return (
    <div className="px-4 py-2">
      <div className={`grid gap-3 ${stats.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-3'}`}>
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#1C1F2A] p-4 rounded-2xl border border-gray-100 dark:border-slate-800/60 shadow-sm flex flex-col items-center text-center">
            <div className="mb-2">{stat.icon}</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-tight">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
