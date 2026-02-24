'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import TopNav from '@/components/TopNav';
import HeroSection from '@/components/HeroSection';
import PlannerView from '@/components/PlannerView';
import BookingModal from '@/components/BookingModal';
import ReplaceModal from '@/components/ReplaceModal';
import ModifyDrawer from '@/components/ModifyDrawer';
import type { BudgetTier } from '@/data/tripData';

export default function Home() {
  // ── View state ────────────────────────
  const [view, setView] = useState<'home' | 'planner'>('home');
  const [isThinking, setIsThinking] = useState(false);
  const [streamPhase, setStreamPhase] = useState(0);
  const [prompt, setPrompt] = useState('');

  // ── Trip state ────────────────────────
  const [budgetTier, setBudgetTier] = useState<BudgetTier>('mid');
  const [bookedItems, setBookedItems] = useState<Set<string>>(new Set());
  const [replacements, setReplacements] = useState<Record<string, string>>({});

  // ── UI state ──────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookingModal, setBookingModal] = useState<{ open: boolean; itemId: string | null }>({ open: false, itemId: null });
  const [replaceModal, setReplaceModal] = useState<{ open: boolean; itemId: string | null; category: string }>({ open: false, itemId: null, category: '' });
  const [modifyDrawer, setModifyDrawer] = useState<{ open: boolean; itemId: string | null }>({ open: false, itemId: null });

  // ── Handlers ──────────────────────────

  const handleSubmit = useCallback((text: string) => {
    setPrompt(text);
    setView('planner');
    setIsThinking(true);
    setStreamPhase(1);
    // Simulate AI streaming
    setTimeout(() => { setStreamPhase(2); setIsThinking(false); }, 2800);
    setTimeout(() => setStreamPhase(3), 3800);
    setTimeout(() => setStreamPhase(4), 4800);
    setTimeout(() => setStreamPhase(5), 5800);
    setTimeout(() => setStreamPhase(6), 6500);
  }, []);

  const handleGoHome = useCallback(() => {
    setView('home');
    setStreamPhase(0);
    setIsThinking(false);
  }, []);

  const handleBook = useCallback((itemId: string) => {
    setBookingModal({ open: true, itemId });
  }, []);

  const handleConfirmBooking = useCallback((itemId: string) => {
    setBookedItems(prev => {
      const next = new Set(prev);
      next.add(itemId);
      return next;
    });
  }, []);

  const handleReplace = useCallback((itemId: string, category: string) => {
    setReplaceModal({ open: true, itemId, category });
  }, []);

  const handleReplaceSelect = useCallback((newId: string) => {
    if (replaceModal.itemId) {
      setReplacements(prev => ({ ...prev, [replaceModal.itemId!]: newId }));
    }
  }, [replaceModal.itemId]);

  const handleModify = useCallback((itemId: string) => {
    setModifyDrawer({ open: true, itemId });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-mesh noise">
      <TopNav
        onLogoClick={handleGoHome}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        showSidebarToggle={view === 'planner'}
      />

      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <HeroSection key="hero" onSubmit={handleSubmit} />
        ) : (
          <PlannerView
            key="planner"
            streamPhase={streamPhase}
            isThinking={isThinking}
            budgetTier={budgetTier}
            onBudgetChange={setBudgetTier}
            bookedItems={bookedItems}
            onBook={handleBook}
            onReplace={handleReplace}
            onModify={handleModify}
            sidebarOpen={sidebarOpen}
            onCloseSidebar={() => setSidebarOpen(false)}
            replacements={replacements}
          />
        )}
      </AnimatePresence>

      {/* Modals & Drawers */}
      <BookingModal
        open={bookingModal.open}
        itemId={bookingModal.itemId}
        onClose={() => setBookingModal({ open: false, itemId: null })}
        onConfirm={handleConfirmBooking}
        isBooked={bookingModal.itemId ? bookedItems.has(bookingModal.itemId) : false}
      />

      <ReplaceModal
        open={replaceModal.open}
        itemId={replaceModal.itemId}
        category={replaceModal.category}
        budgetTier={budgetTier}
        onClose={() => setReplaceModal({ open: false, itemId: null, category: '' })}
        onSelect={handleReplaceSelect}
      />

      <ModifyDrawer
        open={modifyDrawer.open}
        itemId={modifyDrawer.itemId}
        onClose={() => setModifyDrawer({ open: false, itemId: null })}
      />
    </div>
  );
}
