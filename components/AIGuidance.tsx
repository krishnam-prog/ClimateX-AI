'use client';

import { motion } from 'framer-motion';

interface AIGuidanceProps {
  advice: AIAdvice | null;
  weather: WeatherData;
}

export default function AIGuidance({ advice, weather }: AIGuidanceProps) {
  const suggestion = advice?.summary ?? `Today feels like ${weather.description} with ${weather.humidity}% humidity. Stay alert for changes in air quality and hydrate regularly.`;

  return (
    <section id="guidance" className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-3xl">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">AI Daily Guidance</p>
          <h2 className="text-3xl font-semibold text-white">Smart weather recommendations</h2>
        </div>
        <span className="rounded-full border border-cyan-300/15 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">Based on weather, air quality and climate risk</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-[32px] border border-white/10 bg-[#081a2e]/70 p-6"
        >
          <h3 className="text-lg font-semibold text-white">AI weather summary</h3>
          <p className="mt-4 text-slate-300">{suggestion}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-cyan-300/15 bg-white/5 p-5 text-slate-300 shadow-[0_0_30px_rgba(0,255,255,0.05)]">
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">Climate risk</p>
              <p className="mt-2 text-xl font-semibold text-white">{weather.riskIndicator}</p>
            </div>
            <div className="rounded-3xl border border-purple-300/15 bg-white/5 p-5 text-slate-300 shadow-[0_0_30px_rgba(236,72,153,0.05)]">
              <p className="text-xs uppercase tracking-[0.28em] text-purple-300/70">Pollution index</p>
              <p className="mt-2 text-xl font-semibold text-white">{weather.aqi}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-5"
        >
          <div className="rounded-[32px] border border-white/10 bg-[#081625]/70 p-6 shadow-[0_30px_90px_rgba(0,255,255,0.06)]">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/70">Top DOs</p>
            <ul className="mt-4 space-y-3 text-slate-300">
              {advice?.dos.map((item) => (
                <li key={item} className="rounded-3xl border border-cyan-300/15 bg-white/5 p-4 text-white">{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#081625]/70 p-6 shadow-[0_30px_90px_rgba(255,20,147,0.04)]">
            <p className="text-sm uppercase tracking-[0.28em] text-fuchsia-300/70">Top DON’Ts</p>
            <ul className="mt-4 space-y-3 text-slate-300">
              {advice?.donts.map((item) => (
                <li key={item} className="rounded-3xl border border-fuchsia-300/15 bg-white/5 p-4 text-white">{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface WeatherData {
  description: string;
  riskIndicator: string;
  aqi: number;
}

interface AIAdvice {
  summary: string;
  dos: string[];
  donts: string[];
}
