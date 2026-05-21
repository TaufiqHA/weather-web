export type Location = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
};

export type WeatherData = {
  current: {
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    isDay: number;
    uvIndex: number;
  };
  hourly: {
    time: string[];
    temp: number[];
    weatherCode: number[];
    isDay: number[];
  };
  daily: {
    time: string[];
    weatherCode: number[];
    tempMax: number[];
    tempMin: number[];
  };
  timezone: string;
  aqi?: number;
};
