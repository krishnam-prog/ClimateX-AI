'use client';

import { motion } from 'framer-motion';

interface WeatherAtmosphereProps {
  condition: string;
}

export default function WeatherAtmosphere({ condition }: WeatherAtmosphereProps) {
  const lower = condition.toLowerCase();
  const isRain = lower.includes('rain') || lower.includes('drizzle');
  const isSnow = lower.includes('snow');
  const isThunder = lower.includes('thunder');
  const isNight = lower.includes('clear') || lower.includes('clouds') || lower.includes('mist') || lower.includes('fog');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(20,232,255,0.18),_transparent_22%),radial-gradient(circle_at_75%_15%,_rgba(255,116,255,0.12),_transparent_16%)]"
      />

      <div className={`weather-effect ${isRain ? 'weather-rain' : ''} ${isSnow ? 'weather-snow' : ''} ${isThunder ? 'weather-thunder' : ''} ${isNight && !isRain && !isSnow ? 'weather-stars' : ''}`}>
        {Array.from({ length: isRain ? 24 : isSnow ? 30 : 0 }).map((_, index) => (
          <span key={`${condition}-particle-${index}`} style={{ left: `${(index * 4) % 100}%`, animationDelay: `${(index % 10) * 0.12}s`, animationDuration: `${isRain ? 1.6 : 5}s` }} />
        ))}
      </div>
    </div>
  );
}
