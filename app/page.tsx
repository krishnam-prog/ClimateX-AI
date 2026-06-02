'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar.js';
import HeroPanel from '../components/HeroPanel.js';
import WeatherSearch from '../components/WeatherSearch.js';
import AIGuidance from '../components/AIGuidance.js';
import EnvironmentDashboard from '../components/EnvironmentDashboard.js';
import TravelSuggestions from '../components/TravelSuggestions.js';
import VoiceSearch from '../components/VoiceSearch.js';
import WeatherAtmosphere from '../components/WeatherAtmosphere.js';
import Footer from '../components/Footer.js';

const weatherThemes: Record<string, string> = {
  Clear: 'rgba(2, 16, 43, 1) 0%, rgba(7, 18, 36, 1) 35%, rgba(14, 25, 55, 1) 100%',
  Clouds: 'rgba(4, 14, 32, 1) 0%, rgba(10, 20, 45, 1) 45%, rgba(18, 30, 62, 1) 100%',
  Rain: 'rgba(2, 11, 28, 1) 0%, rgba(8, 17, 36, 1) 40%, rgba(14, 28, 56, 1) 100%',
  Snow: 'rgba(10, 16, 30, 1) 0%, rgba(16, 27, 48, 1) 45%, rgba(24, 36, 70, 1) 100%',
  Thunderstorm: 'rgba(5, 7, 18, 1) 0%, rgba(10, 15, 42, 1) 45%, rgba(16, 22, 54, 1) 100%',
  Mist: 'rgba(8, 18, 34, 1) 0%, rgba(11, 25, 47, 1) 42%, rgba(16, 36, 70, 1) 100%',
};

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [aiAdvice, setAiAdvice] = useState<AIAdvice | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const themeStyle = useMemo(() => {
    if (!weather) {
      return {
        background: 'linear-gradient(180deg, #04080f 0%, #071023 55%, #0d162f 100%)',
      };
    }

    const gradient = weatherThemes[weather.condition] || weatherThemes.Clear;
    return {
      background: `linear-gradient(180deg, ${gradient})`,
    };
  }, [weather]);

  const handleUpdate = async (city: string) => {
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`/api/weather?location=${encodeURIComponent(city)}`);
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.message || 'Unable to fetch weather');
      }
      setWeather(payload.weather);
      setAiAdvice(payload.advice);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={themeStyle} className="relative min-h-screen text-white transition-all duration-700">
      <WeatherAtmosphere condition={weather?.condition || 'Clear'} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_22%),radial-gradient(circle_at_80%_20%,_rgba(81,89,255,0.08),_transparent_18%)] pointer-events-none" />
      <Navbar />
      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1360px] flex-col gap-24 px-6 py-8">
        <HeroPanel />
        <section id="search">
          <WeatherSearch onSearch={handleUpdate} loading={loading} error={error} weather={weather} />
        </section>
        <AnimatePresence mode="wait">
          {weather && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="space-y-10"
            >
              <AIGuidance advice={aiAdvice} weather={weather} />
              <EnvironmentDashboard weather={weather} />
              <TravelSuggestions weather={weather} />
            </motion.div>
          )}
        </AnimatePresence>
        <section id="voice">
          <VoiceSearch onSearch={handleUpdate} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

interface WeatherData {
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
  co2: number;
  pollutionLevel: string;
  riskIndicator: string;
}

interface AIAdvice {
  summary: string;
  dos: string[];
  donts: string[];
}
