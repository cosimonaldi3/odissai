'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, DollarSign, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BudgetTier, calculateBudget, tripMeta } from '@/data/tripData';

interface TripHeaderProps {
  budgetTier: BudgetTier;
  onBudgetChange: (tier: BudgetTier) => void;
}

const tierLabels: Record<BudgetTier, { label: string; emoji: string }> = {
  budget: { label: 'Budget', emoji: '💰' },
  mid: { label: 'Mid-range', emoji: '✨' },
  luxury: { label: 'Luxury', emoji: '👑' },
};

export default function TripHeader({ budgetTier, onBudgetChange }: TripHeaderProps) {
  const budget = calculateBudget(budgetTier);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="default" className="gap-1 text-xs">
              <Sparkles className="h-3 w-3" />
              AI Generated
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            {tripMeta.destination}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-stone-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {tripMeta.startDate} – {tripMeta.endDate}
            </span>
            <span className="text-stone-300">·</span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {tripMeta.travelers} travelers
            </span>
            <span className="text-stone-300">·</span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {tripMeta.days} days
            </span>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-stone-400 uppercase tracking-wider font-medium">Est. Total</p>
          <p className="text-2xl font-bold text-stone-900">
            ${budget.total.toLocaleString()}
          </p>
          <p className="text-xs text-stone-400">for {tripMeta.travelers} people</p>
        </div>
      </div>

      {/* Budget tier selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-stone-500 font-medium mr-1">Style:</span>
        {(['budget', 'mid', 'luxury'] as BudgetTier[]).map(tier => (
          <button
            key={tier}
            onClick={() => onBudgetChange(tier)}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer
              ${budgetTier === tier
                ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300 hover:bg-stone-50'
              }
            `}
          >
            <span>{tierLabels[tier].emoji}</span>
            {tierLabels[tier].label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
