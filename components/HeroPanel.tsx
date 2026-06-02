'use client';

import { motion } from 'framer-motion';
import EarthScene from './EarthScene';

export default function HeroPanel() {
  return (
    <section className="relative overflow-hidden pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,255,255,0.12),_transparent_35%),radial-gradient(circle_at_70%_40%,_rgba(236,72,153,0.12),_transparent_28%)]" />
      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-12 px-6 pb-24 text-white">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.36em] text-cyan-200 shadow-[0_0_40px_rgba(56,189,248,0.08)] backdrop-blur-xl">
              Live AI Weather Intelligence
            </div>
            <div className="space-y-5">
              <h1 className="text-5xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
                ClimateX AI — Future of Weather Intelligence
              </h1>
              <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
                Real-time weather insights, AI-powered recommendations, environmental intelligence, and futuristic climate visualization.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#search"
                className="rounded-full bg-cyan-400/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100 transition hover:scale-[1.02] hover:bg-cyan-400/25"
              >
                Explore weather
              </a>
              <a
                href="#environment"
                className="rounded-full border border-fuchsia-500/25 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-fuchsia-400/40 hover:bg-white/10"
              >
                Climate dashboard
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl rounded-[36px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_120px_rgba(0,255,255,0.08)] backdrop-blur-3xl"
          >
            <div className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400/40 to-violet-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-cyan-200/10 bg-[#071021]/70 p-6">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-blue-400" />
              <div className="pb-6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Holographic Climate Sphere</p>
                <p className="mt-3 text-lg font-semibold text-white">Interactive Earth simulation with weather energy flow.</p>
              </div>
              <div className="h-[420px] sm:h-[450px]">
                <EarthScene />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
