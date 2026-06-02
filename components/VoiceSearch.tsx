'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface VoiceSearchProps {
  onSearch: (location: string) => Promise<void>;
}

export default function VoiceSearch({ onSearch }: VoiceSearchProps) {
  const [status, setStatus] = useState('Tap to speak');
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      setSupported(true);
    }
  }, []);

  const handleVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus('Voice search unsupported');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setStatus('Listening...');

    recognition.onresult = async (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setStatus(`Heard: ${transcript}`);
      const location = transcript.replace(/show weather of|weather of|show weather|for/i, '').trim();
      if (location) {
        await onSearch(location);
      }
    };

    recognition.onerror = () => {
      setStatus('Unable to process voice query');
    };

    recognition.onend = () => {
      if (status === 'Listening...') {
        setStatus('Tap to speak');
      }
    };

    recognition.start();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-3xl"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Voice search</p>
          <h2 className="text-3xl font-semibold text-white">Ask ClimateX out loud</h2>
          <p className="mt-3 max-w-2xl text-slate-300">Say “Show weather of Tokyo” and let the AI pull live climate intelligence instantly.</p>
        </div>
        <button
          onClick={handleVoice}
          disabled={!supported}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_20px_80px_rgba(56,189,248,0.18)] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {supported ? 'Start voice search' : 'Voice unsupported'}
        </button>
      </div>
      <div className="mt-6 rounded-[28px] border border-white/10 bg-slate-950/60 p-5 text-slate-300">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/70">Current status</p>
        <p className="mt-3 text-base text-white">{status}</p>
      </div>
    </motion.div>
  );
}
