'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Sunset, Moon, Plus, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ItemCard from '@/components/ItemCard';
import { cn } from '@/lib/utils';
import type { Activity, BudgetTier } from '@/data/tripData';
import { getActivitiesByDay } from '@/data/tripData';

interface DayTimelineProps {
  budgetTier: BudgetTier;
  bookedItems: Set<string>;
  onBook: (id: string) => void;
  onReplace: (id: string, category: string) => void;
  onModify: (id: string) => void;
  replacements: Record<string, string>;
}

const timeOfDayConfig = {
  morning: { icon: Sun, label: 'Morning', color: 'text-amber-500', bg: 'bg-amber-50' },
  afternoon: { icon: Sunset, label: 'Afternoon', color: 'text-orange-500', bg: 'bg-orange-50' },
  evening: { icon: Moon, label: 'Evening', color: 'text-indigo-500', bg: 'bg-indigo-50' },
};

const dayLabels = [
  'Arrival & Downtown',
  'Midtown & Culture',
  'Neighborhoods & Nightlife',
  'Last Day & Departure',
];

export default function DayTimeline({ budgetTier, bookedItems, onBook, onReplace, onModify, replacements }: DayTimelineProps) {
  const [activeDay, setActiveDay] = useState(1);

  const dayActivities = getActivitiesByDay(budgetTier, activeDay);
  const timeSlots: { timeOfDay: 'morning' | 'afternoon' | 'evening'; activities: Activity[] }[] = [
    { timeOfDay: 'morning', activities: dayActivities.filter(a => a.timeOfDay === 'morning') },
    { timeOfDay: 'afternoon', activities: dayActivities.filter(a => a.timeOfDay === 'afternoon') },
    { timeOfDay: 'evening', activities: dayActivities.filter(a => a.timeOfDay === 'evening') },
  ];

  return (
    <div className="space-y-4">
      {/* Day tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {[1, 2, 3, 4].map(day => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
              activeDay === day
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300'
            )}
          >
            <span className="font-bold">Day {day}</span>
            <span className="text-xs ml-1.5 opacity-80">
              Mar {14 + day}
            </span>
          </button>
        ))}
      </div>

      {/* Day subtitle */}
      <p className="text-sm text-stone-500 font-medium">{dayLabels[activeDay - 1]}</p>

      {/* Timeline */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`day-${activeDay}-${budgetTier}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {timeSlots.map(({ timeOfDay, activities: acts }) => {
            const config = timeOfDayConfig[timeOfDay];
            const Icon = config.icon;
            return (
              <div key={timeOfDay} className="relative">
                {/* Time of day header */}
                <div className="flex items-center gap-2 mb-3">
                  <div className={cn('flex items-center justify-center w-7 h-7 rounded-lg', config.bg)}>
                    <Icon className={cn('h-4 w-4', config.color)} />
                  </div>
                  <span className="text-sm font-semibold text-stone-700">{config.label}</span>
                  <div className="flex-1 h-px bg-stone-100" />
                </div>

                {/* Activity cards */}
                <div className="pl-3 border-l-2 border-stone-100 ml-3.5 space-y-3">
                  {acts.map((activity, idx) => (
                    <ItemCard
                      key={activity.id}
                      item={activity}
                      isBooked={bookedItems.has(activity.id)}
                      onBook={onBook}
                      onReplace={onReplace}
                      onModify={onModify}
                      index={idx}
                    />
                  ))}
                  {acts.length === 0 && (
                    <div className="py-6 text-center text-xs text-stone-400">
                      No activities planned for this time slot.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
