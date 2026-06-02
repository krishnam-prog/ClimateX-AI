'use client';

import { motion } from 'framer-motion';

interface EnvironmentDashboardProps {
  weather: WeatherData;
}

function meterColor(value: number) {
  if (value <= 50) return 'bg-emerald-400';
  if (value <= 100) return 'bg-yellow-300';
  return 'bg-rose-400';
}

export default function EnvironmentDashboard({ weather }: EnvironmentDashboardProps) {
  return (
    <section id="environment" className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-3xl">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Global warming intelligence</p>
          <h2 className="text-3xl font-semibold text-white">CO₂, AQI and climate risk dashboard</h2>
        </div>
        <div className="rounded-full border border-cyan-300/15 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">Heatwave alert active</div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-4"
        >
          <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">CO₂ percentage</p>
                <p className="mt-3 text-4xl font-semibold text-white">{weather.co2}%</p>
              </div>
              <div className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">{weather.pollutionLevel}</div>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Climate risk indicator</p>
            <p className="mt-4 text-3xl font-semibold text-white">{weather.riskIndicator}</p>
            <div className="mt-5 h-4 overflow-hidden rounded-full bg-white/5">
              <div className={`h-full ${meterColor(weather.aqi)} transition-all duration-500`} style={{ width: `${Math.min(weather.aqi, 150)}%` }} />
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-[32px] border border-white/10 bg-[#081523]/70 p-6 shadow-[0_40px_120px_rgba(0,255,255,0.06)]"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { label: 'AQI meter', value: weather.aqi },
              { label: 'Rain probability', value: `${weather.rainChance}%` },
              { label: 'UV protection', value: `${weather.uvIndex} / 11` },
              { label: 'Humidity status', value: `${weather.humidity}%` },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-300 shadow-[0_0_30px_rgba(0,255,255,0.05)]">
                <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">{item.label}</p>
                <p className="mt-3 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[28px] border border-purple-300/15 bg-[#0b172d]/80 p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-purple-300/70">Environmental awareness</p>
            <p className="mt-3 text-slate-300">Air quality, CO₂ and local humidity levels are used to shape safe habits for today. Green indicates safe conditions, red signals caution.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface WeatherData {
  aqi: number;
  rainChance: number;
  uvIndex: number;
  humidity: number;
  co2: number;
  pollutionLevel: string;
  riskIndicator: string;
}
