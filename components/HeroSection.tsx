'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, MapPin, Plane, Sun, Cherry, Mountain, Palmtree } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onSubmit: (prompt: string) => void;
}

const examplePrompts = [
  { icon: '🗽', label: 'New York for 4 days', prompt: 'Organize a trip in New York for me' },
  { icon: '🗼', label: 'Tokyo in spring', prompt: 'Plan a cherry blossom trip to Tokyo' },
  { icon: '🥐', label: 'Paris weekend', prompt: 'Plan a romantic weekend in Paris' },
  { icon: '🏖️', label: 'Bali retreat', prompt: 'Organize a wellness retreat in Bali' },
  { icon: '🎡', label: 'London family trip', prompt: 'Plan a family trip to London with kids' },
  { icon: '🏔️', label: 'Swiss Alps adventure', prompt: 'Organize an adventure trip in the Swiss Alps' },
];

export default function HeroSection({ onSubmit }: HeroSectionProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt.trim());
    }
  };

  const handleChipClick = (text: string) => {
    setPrompt(text);
    onSubmit(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4"
    >
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[15%] left-[10%] text-4xl opacity-20"
        >
          ✈️
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[25%] right-[15%] text-3xl opacity-15"
        >
          🌍
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[30%] left-[20%] text-3xl opacity-15"
        >
          🧳
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-[25%] right-[12%] text-4xl opacity-15"
        >
          🗺️
        </motion.div>
      </div>

      <div className="w-full max-w-2xl mx-auto text-center space-y-8 relative">
        {/* Logo / Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-medium">
            <Sparkles className="h-3 w-3" />
            AI-Powered Travel Planning
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-stone-900">
            Where to <span className="text-gradient">next</span>?
          </h1>
          <p className="text-lg text-stone-500 max-w-md mx-auto leading-relaxed">
            Tell us your dream trip and our AI will craft a complete, bookable travel plan in seconds.
          </p>
        </motion.div>

        {/* Search Input */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative"
        >
          <div className="relative flex items-center bg-white rounded-2xl border border-stone-200 shadow-lg shadow-stone-200/50 hover:shadow-xl hover:border-stone-300 transition-all duration-200 focus-within:shadow-xl focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-500/10">
            <MapPin className="absolute left-4 h-5 w-5 text-stone-400" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask your travel AI… e.g. &quot;Organize a trip in New York for me&quot;"
              className="flex-1 h-14 sm:h-16 pl-12 pr-14 bg-transparent text-stone-900 text-base sm:text-lg placeholder:text-stone-400 focus:outline-none rounded-2xl"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!prompt.trim()}
              className="absolute right-2 h-10 w-10 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-30"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </motion.form>

        {/* Example Prompt Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-3"
        >
          <p className="text-xs text-stone-400 uppercase tracking-wider font-medium">Try an example</p>
          <div className="flex flex-wrap justify-center gap-2">
            {examplePrompts.map(({ icon, label, prompt: p }) => (
              <button
                key={label}
                onClick={() => handleChipClick(p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-stone-200 text-sm text-stone-600 hover:bg-stone-50 hover:border-stone-300 hover:text-stone-900 hover:shadow-sm transition-all duration-150 cursor-pointer"
              >
                <span>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-6 text-xs text-stone-400 pt-4"
        >
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Free to plan
          </span>
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
            100+ destinations
          </span>
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Best prices
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
