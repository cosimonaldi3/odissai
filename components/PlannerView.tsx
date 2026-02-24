'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane, Building2, Calendar, DollarSign, ChevronDown, Brain, Sparkles,
} from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import TripHeader from '@/components/TripHeader';
import ItemCard from '@/components/ItemCard';
import DayTimeline from '@/components/DayTimeline';
import BudgetSummary from '@/components/BudgetSummary';
import AIThinking from '@/components/AIThinking';
import { SkeletonSection } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { BudgetTier, TripItem } from '@/data/tripData';
import {
  getFlightsByTier,
  getHotelsByTier,
  aiReasoning,
} from '@/data/tripData';

interface PlannerViewProps {
  streamPhase: number;
  isThinking: boolean;
  budgetTier: BudgetTier;
  onBudgetChange: (tier: BudgetTier) => void;
  bookedItems: Set<string>;
  onBook: (id: string) => void;
  onReplace: (id: string, category: string) => void;
  onModify: (id: string) => void;
  sidebarOpen: boolean;
  onCloseSidebar: () => void;
  replacements: Record<string, string>;
}

export default function PlannerView({
  streamPhase,
  isThinking,
  budgetTier,
  onBudgetChange,
  bookedItems,
  onBook,
  onReplace,
  onModify,
  sidebarOpen,
  onCloseSidebar,
  replacements,
}: PlannerViewProps) {
  const [activeSection, setActiveSection] = useState('itinerary');
  const [reasoningOpen, setReasoningOpen] = useState(false);

  const { outbound, return_: returnFlights } = getFlightsByTier(budgetTier);
  const hotels = getHotelsByTier(budgetTier);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[calc(100vh-3.5rem)]"
    >
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={onCloseSidebar}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        bookedCount={bookedItems.size}
      />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-6 space-y-8">
          {/* AI Thinking State */}
          <AnimatePresence>
            {isThinking && streamPhase <= 1 && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="py-12"
              >
                <AIThinking step={streamPhase} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trip Header — appears at phase 2 */}
          {streamPhase >= 2 && (
            <TripHeader budgetTier={budgetTier} onBudgetChange={onBudgetChange} />
          )}

          {/* AI Reasoning collapse */}
          {streamPhase >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <button
                onClick={() => setReasoningOpen(!reasoningOpen)}
                className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-700 transition-colors cursor-pointer"
              >
                <Brain className="h-3.5 w-3.5" />
                <span className="font-medium">Trip logic</span>
                <ChevronDown className={cn('h-3 w-3 transition-transform', reasoningOpen && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {reasoningOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 p-3 bg-stone-50 rounded-xl border border-stone-100 space-y-1.5">
                      {aiReasoning.map((point, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-600">
                          <Sparkles className="h-3 w-3 text-brand-400 mt-0.5 flex-shrink-0" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── ITINERARY SECTION ── */}
          <div id="section-itinerary">
            {streamPhase >= 2 ? (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                  </div>
                  <h2 className="text-lg font-bold text-stone-900">Day-by-Day Itinerary</h2>
                </div>
                <DayTimeline
                  budgetTier={budgetTier}
                  bookedItems={bookedItems}
                  onBook={onBook}
                  onReplace={onReplace}
                  onModify={onModify}
                  replacements={replacements}
                />
              </motion.section>
            ) : streamPhase >= 1 ? (
              <SkeletonSection />
            ) : null}
          </div>

          {/* ── FLIGHTS SECTION ── */}
          <div id="section-flights">
            {streamPhase >= 3 ? (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50">
                    <Plane className="h-4 w-4 text-blue-500" />
                  </div>
                  <h2 className="text-lg font-bold text-stone-900">Flights</h2>
                </div>

                {/* Outbound */}
                <div>
                  <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold mb-3 pl-1">
                    ✈️ Outbound — Mar 15
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {outbound.map((flight, i) => (
                      <ItemCard
                        key={flight.id}
                        item={flight}
                        isBooked={bookedItems.has(flight.id)}
                        onBook={onBook}
                        onReplace={onReplace}
                        onModify={onModify}
                        index={i}
                      />
                    ))}
                  </div>
                </div>

                {/* Return */}
                <div>
                  <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold mb-3 pl-1">
                    ✈️ Return — Mar 19
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {returnFlights.map((flight, i) => (
                      <ItemCard
                        key={flight.id}
                        item={flight}
                        isBooked={bookedItems.has(flight.id)}
                        onBook={onBook}
                        onReplace={onReplace}
                        onModify={onModify}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              </motion.section>
            ) : streamPhase >= 2 ? (
              <SkeletonSection />
            ) : null}
          </div>

          {/* ── HOTELS SECTION ── */}
          <div id="section-hotels">
            {streamPhase >= 4 ? (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-50">
                    <Building2 className="h-4 w-4 text-purple-500" />
                  </div>
                  <h2 className="text-lg font-bold text-stone-900">Stay</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {hotels.map((hotel, i) => (
                    <ItemCard
                      key={hotel.id}
                      item={hotel}
                      isBooked={bookedItems.has(hotel.id)}
                      onBook={onBook}
                      onReplace={onReplace}
                      onModify={onModify}
                      index={i}
                    />
                  ))}
                </div>
              </motion.section>
            ) : streamPhase >= 3 ? (
              <SkeletonSection />
            ) : null}
          </div>

          {/* ── BUDGET SECTION ── */}
          <div id="section-budget">
            {streamPhase >= 5 ? (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-50">
                    <DollarSign className="h-4 w-4 text-amber-500" />
                  </div>
                  <h2 className="text-lg font-bold text-stone-900">Budget Summary</h2>
                </div>
                <BudgetSummary budgetTier={budgetTier} />
              </motion.section>
            ) : streamPhase >= 4 ? (
              <SkeletonSection />
            ) : null}
          </div>

          {/* Bottom spacing */}
          <div className="h-12" />
        </div>
      </main>
    </motion.div>
  );
}
