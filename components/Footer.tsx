'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mt-20 w-full max-w-[1360px] px-6 pb-10 pt-16"
    >
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-sm text-slate-300 backdrop-blur-xl">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-white">ClimateX AI</p>
            <p className="text-slate-400">A next-gen weather intelligence experience.</p>
          </div>
          <div className="text-cyan-300">Built for immersive climate awareness.</div>
        </div>
        <div className="grid gap-4 text-slate-400 sm:grid-cols-3">
          <span>Real-time weather intelligence</span>
          <span>CO₂ & AQI monitoring</span>
          <span>Futuristic 3D experience</span>
        </div>
      </div>
    </motion.footer>
  );
}
