'use client';

import { motion } from 'framer-motion';

const links = [
  { label: 'Search', href: '#search' },
  { label: 'Guidance', href: '#guidance' },
  { label: 'Environment', href: '#environment' },
  { label: 'Travel', href: '#travel' },
  { label: 'Voice', href: '#voice' },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed inset-x-0 top-4 z-50 mx-auto flex max-w-[1360px] items-center justify-between px-6 py-4 shadow-neon backdrop-blur-xl"
    >
      <div className="flex items-center gap-3 text-sm uppercase tracking-[0.36em] text-cyan-200">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 shadow-[0_0_40px_rgba(56,189,248,0.22)]"></div>
        <span className="font-semibold text-white">ClimateX AI</span>
      </div>
      <div className="hidden items-center gap-6 md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="transition hover:text-cyan-300">
            {link.label}
          </a>
        ))}
      </div>
      <button className="hidden rounded-full border border-cyan-300/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-100 transition hover:scale-[1.03] hover:bg-cyan-500/15 md:inline-flex">
        Launch AI Radar
      </button>
    </motion.nav>
  );
}
