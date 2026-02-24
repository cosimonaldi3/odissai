'use client';

import { motion } from 'framer-motion';
import { DollarSign, Plane, Building2, MapPin, Utensils, Bus, TrendingDown, Calendar, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { BudgetTier, BudgetBreakdown } from '@/data/tripData';
import { calculateBudget, tripMeta } from '@/data/tripData';

interface BudgetSummaryProps {
  budgetTier: BudgetTier;
}

const categoryConfig = [
  { key: 'flights' as const, icon: Plane, label: 'Flights', color: 'bg-blue-500' },
  { key: 'hotel' as const, icon: Building2, label: 'Hotel', color: 'bg-purple-500' },
  { key: 'activities' as const, icon: MapPin, label: 'Activities', color: 'bg-emerald-500' },
  { key: 'food' as const, icon: Utensils, label: 'Food (est.)', color: 'bg-amber-500' },
  { key: 'transport' as const, icon: Bus, label: 'Transport (est.)', color: 'bg-rose-500' },
];

export default function BudgetSummary({ budgetTier }: BudgetSummaryProps) {
  const budget = calculateBudget(budgetTier);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <Card>
        <CardContent className="p-5 space-y-4">
          {/* Total */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Estimated Total</p>
              <p className="text-3xl font-bold text-stone-900">${budget.total.toLocaleString()}</p>
              <p className="text-xs text-stone-500">for {tripMeta.travelers} travelers • {tripMeta.days} days</p>
            </div>
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-50">
              <DollarSign className="h-6 w-6 text-brand-600" />
            </div>
          </div>

          {/* Breakdown bars */}
          <div className="space-y-3 pt-2">
            {categoryConfig.map(({ key, icon: Icon, label, color }) => {
              const amount = budget[key];
              const pct = Math.round((amount / budget.total) * 100);
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-stone-600">
                      <Icon className="h-3.5 w-3.5 text-stone-400" />
                      {label}
                    </span>
                    <span className="font-semibold text-stone-900">${amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                      className={cn('h-full rounded-full', color)}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Per-person */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm text-stone-500">Per person</span>
            <span className="text-lg font-bold text-stone-900">
              ${Math.round(budget.total / tripMeta.travelers).toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 gap-2">
          <Calendar className="h-4 w-4" />
          Add to Calendar
        </Button>
        <Button variant="outline" className="flex-1 gap-2">
          <Share2 className="h-4 w-4" />
          Share Trip
        </Button>
      </div>
    </motion.div>
  );
}
