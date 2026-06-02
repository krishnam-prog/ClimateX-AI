'use client';

import { motion } from 'framer-motion';

interface TravelSuggestionsProps {
  weather: WeatherData;
}

export default function TravelSuggestions({ weather }: TravelSuggestionsProps) {
  const isStorm = weather.condition.toLowerCase().includes('rain') || weather.condition.toLowerCase().includes('storm');
  const isHighPollution = weather.aqi > 100;
  const smallTemp = weather.temperature <= 12;

  const suggestions = [
    {
      icon: '🚴',
      title: isStorm ? 'Indoor mobility' : 'Cycling opportunity',
      text: isStorm
        ? 'Switch to indoor fitness with smart climate controls while rain passes.'
        : 'Perfect weather for cycling and effortless exploration with refreshing air.',
    },
    {
      icon: '🏙️',
      title: isHighPollution ? 'Urban calm' : 'City sightseeing',
      text: isHighPollution
        ? 'Enjoy indoor museum tours and low-impact city experiences while air quality recovers.'
        : 'Great day for sightseeing with crisp air and glowing daylight.',
    },
    {
      icon: '🏠',
      title: isHighPollution ? 'Indoor sanctuary' : smallTemp ? 'Warm indoor comfort' : 'Smart indoor planning',
      text: isHighPollution
        ? 'Stay inside if pollution is high and enjoy healthy household air systems.'
        : smallTemp
        ? 'Cool conditions call for cozy indoor planning and premium climate comfort.'
        : 'Balance indoor breaks with fresh outdoor moments to stay energized.',
    },
    {
      icon: '🧴',
      title: weather.uvIndex >= 7 ? 'Sun protection' : 'Comfortable weather',
      text: weather.uvIndex >= 7
        ? 'Use sunscreen when UV levels climb and keep hydrated through the day.'
        : 'A comfortable climate for outdoor movement and mindful weather choices.',
    },
  ];
  const isStorm = weather.condition.toLowerCase().includes('rain') || weather.condition.toLowerCase().includes('storm');
  return (
    <section className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-3xl">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">AI travel & activity guidance</p>
          <h2 className="text-3xl font-semibold text-white">Smart suggestions for your day</h2>
        </div>
        <div className="rounded-full border border-emerald-300/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">{isStorm ? 'Avoid outdoor lakeside travel' : 'Ready for adventure'}</div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {suggestions.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ y: -8, scale: 1.01 }}
            className="rounded-[28px] border border-white/10 bg-[#081a2b]/80 p-6 shadow-[0_24px_80px_rgba(0,255,255,0.05)] transition"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl shadow-[0_10px_40px_rgba(0,255,255,0.08)]">
              {card.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-slate-300">{card.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

interface WeatherData {
  condition: string;
}
