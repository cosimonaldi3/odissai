'use client';

import { motion } from 'framer-motion';
import { Sparkles, Brain } from 'lucide-react';

const thinkingSteps = [
  'Analyzing your request…',
  'Finding the best flights…',
  'Comparing hotel options…',
  'Building your itinerary…',
  'Optimizing for your budget…',
];

interface AIThinkingProps {
  step: number; // 0–4 maps to thinkingSteps
}

export default function AIThinking({ step }: AIThinkingProps) {
  const clampedStep = Math.min(step, thinkingSteps.length - 1);
  const progress = ((clampedStep + 1) / thinkingSteps.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-lg shadow-stone-200/30 p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-md shadow-brand-500/20">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-900">OdissAI is thinking</p>
            <p className="text-xs text-stone-500">Planning your perfect trip…</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 rounded-full"
            />
          </div>
        </div>

        {/* Status steps */}
        <div className="space-y-2">
          {thinkingSteps.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: i <= clampedStep ? 1 : 0.3,
                x: 0,
              }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="flex items-center gap-2 text-sm"
            >
              {i < clampedStep ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              ) : i === clampedStep ? (
                <div className="w-4 h-4 rounded-full border-2 border-brand-500 flex items-center justify-center flex-shrink-0">
                  <motion.div
                    animate={{ scale: [0.5, 1, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-brand-500"
                  />
                </div>
              ) : (
                <div className="w-4 h-4 rounded-full border-2 border-stone-200 flex-shrink-0" />
              )}
              <span className={i <= clampedStep ? 'text-stone-700' : 'text-stone-400'}>
                {text}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Animated dots */}
        <div className="flex items-center justify-center gap-1 pt-1">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ scale: [0, 1, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
              className="w-1.5 h-1.5 rounded-full bg-brand-400"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
