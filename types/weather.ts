export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  description: string;
  aqi: number;
  uvIndex: number;
  visibility: number;
  pressure: number;
  rainChance: number;
  sunrise: string;
  sunset: string;
  clouds: number;
  co2: number | null;
  pollutionLevel: string;
  riskIndicator: string;
}

export interface AIAdvice {
  summary: string;
  dos: string[];
  donts: string[];
}
