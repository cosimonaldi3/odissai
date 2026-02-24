'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getItemById, getAlternatives } from '@/data/tripData';
import type { BudgetTier, TripItem, Flight, Hotel, Activity } from '@/data/tripData';

interface ReplaceModalProps {
  open: boolean;
  itemId: string | null;
  category: string;
  budgetTier: BudgetTier;
  onClose: () => void;
  onSelect: (newId: string) => void;
}

function getItemPrice(item: TripItem): number {
  if (item.category === 'hotel') return (item as Hotel).totalPrice;
  if (item.category === 'flight') return (item as Flight).price;
  return (item as Activity).price;
}

function getItemName(item: TripItem): string {
  if (item.category === 'flight') return `${(item as Flight).airline} — ${(item as Flight).fromCode} → ${(item as Flight).toCode}`;
  if (item.category === 'hotel') return (item as Hotel).name;
  return item.name;
}

export default function ReplaceModal({ open, itemId, category, budgetTier, onClose, onSelect }: ReplaceModalProps) {
  const item = itemId ? getItemById(itemId) : null;
  const alternatives = item ? getAlternatives(item, budgetTier) : [];

  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Replace Option</DialogTitle>
          <DialogDescription>
            Choose an alternative to replace <strong>{getItemName(item)}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {alternatives.length === 0 ? (
            <div className="py-8 text-center text-sm text-stone-400">
              No alternatives available for this tier.
            </div>
          ) : (
            alternatives.map((alt, i) => (
              <motion.div
                key={alt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <button
                  onClick={() => { onSelect(alt.id); onClose(); }}
                  className="w-full text-left p-4 rounded-xl border border-stone-200 hover:border-brand-300 hover:bg-brand-50/50 transition-all duration-150 group cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-stone-900 group-hover:text-brand-700 transition-colors">
                        {getItemName(alt)}
                      </p>
                      {'provider' in alt && (
                        <p className="text-xs text-stone-400 mt-0.5">{alt.provider}</p>
                      )}
                      {alt.category === 'hotel' && (
                        <p className="text-xs text-stone-500 mt-1">{(alt as Hotel).neighborhood} • {(alt as Hotel).rating}★</p>
                      )}
                      {alt.category === 'flight' && (
                        <p className="text-xs text-stone-500 mt-1">
                          {(alt as Flight).departureTime} → {(alt as Flight).arrivalTime} • {(alt as Flight).duration}
                          {(alt as Flight).stops === 0 ? ' • Nonstop' : ''}
                        </p>
                      )}
                      {alt.category === 'activity' && (
                        <p className="text-xs text-stone-500 mt-1">{(alt as Activity).duration} • {(alt as Activity).location}</p>
                      )}
                      {alt.badges.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {alt.badges.slice(0, 3).map(b => (
                            <Badge key={b} variant="secondary" className="text-[10px]">{b}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className="font-bold text-stone-900">${getItemPrice(alt).toLocaleString()}</p>
                      <ArrowRight className="h-4 w-4 text-stone-300 group-hover:text-brand-500 transition-colors ml-auto mt-1" />
                    </div>
                  </div>
                </button>
              </motion.div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
