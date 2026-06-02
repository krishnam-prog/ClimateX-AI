'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface WeatherSearchProps {
  onSearch: (location: string) => Promise<void>;
  loading: boolean;
  error: string;
  weather: WeatherData | null;
}

const highlight = 'text-cyan-200';

export default function WeatherSearch({ onSearch, loading, error, weather }: WeatherSearchProps) {
  const [city, setCity] = useState('New York');

  return (
    <div className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-3xl">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Search the globe</p>
            <h2 className="text-3xl font-semibold text-white">Real-time weather system</h2>
            <p className="max-w-xl text-slate-300">Search any city to unlock live weather intelligence, air quality, CO₂ alerts, and AI-powered guidance.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Enter city or location"
              className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/10"
            />
            <button
              disabled={loading}
              onClick={() => onSearch(city)}
              className="rounded-3xl bg-cyan-500/15 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200 transition hover:bg-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Detecting...' : 'Query climate'}
            </button>
          </div>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            {['Live AQI', 'UV Index', 'Wind Speed', 'Feels like'].map((stat, index) => (
              <motion.div
                key={stat}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-cyan-300/10 bg-white/5 p-5 text-sm text-slate-300 shadow-[0_0_30px_rgba(0,255,255,0.05)] transition"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/80">{stat}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{index === 0 ? weather?.aqi ?? '—' : index === 1 ? weather?.uvIndex ?? '—' : index === 2 ? `${weather?.windSpeed ?? '—'} km/h` : `${weather?.feelsLike ?? '—'}°C`}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-[32px] border border-cyan-300/10 bg-[#071423]/70 p-6 shadow-[0_40px_120px_rgba(0,255,255,0.08)]"
        >
          <div className="mb-5 flex items-center justify-between rounded-3xl bg-slate-950/50 p-4 text-sm text-slate-300">
            <div>
              <p className="uppercase tracking-[0.3em] text-cyan-200/80">Current location</p>
              <p className="text-lg font-semibold text-white">{weather?.location ?? 'Awaiting search'}</p>
            </div>
            <span className="rounded-full bg-cyan-400/10 px-3 py-2 text-xs uppercase tracking-[0.26em] text-cyan-200">{weather?.condition ?? 'Clouds'}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-white shadow-glow">
              <p className="text-sm text-slate-300">Temperature</p>
              <p className="mt-3 text-4xl font-semibold">{weather?.temperature ?? '--'}°C</p>
              <p className="mt-2 text-sm text-slate-400">Feels like {weather?.feelsLike ?? '--'}°C</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-white shadow-glow">
              <p className="text-sm text-slate-300">Air quality</p>
              <p className="mt-3 text-4xl font-semibold">{weather?.aqi ?? '--'}</p>
              <p className="mt-2 text-sm text-slate-400">{weather?.pollutionLevel ?? 'Unknown'}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Humidity', value: `${weather?.humidity ?? '--'}%` },
              { label: 'Pressure', value: `${weather?.pressure ?? '--'} hPa` },
              { label: 'Visibility', value: `${weather?.visibility ?? '--'} km` },
              { label: 'Cloud cover', value: `${weather?.clouds ?? '--'}%` },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300 shadow-[0_0_30px_rgba(0,0,0,0.15)]">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">{item.label}</p>
                <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4 text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Sunrise</p>
              <p className="mt-2 text-lg font-semibold text-white">{weather?.sunrise ?? '--'}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4 text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Sunset</p>
              <p className="mt-2 text-lg font-semibold text-white">{weather?.sunset ?? '--'}</p>
            </div>
          </div>
        </motion.div>
      </div>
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
