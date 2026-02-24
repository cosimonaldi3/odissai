'use client';

import { motion } from 'framer-motion';
import {
  Plane, Building2, Calendar, MapPin, DollarSign, Users, ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  bookedCount: number;
}

const sections = [
  { id: 'itinerary', icon: Calendar, label: 'Itinerary' },
  { id: 'flights', icon: Plane, label: 'Flights' },
  { id: 'hotels', icon: Building2, label: 'Stay' },
  { id: 'budget', icon: DollarSign, label: 'Budget' },
];

export default function Sidebar({ open, onClose, activeSection, onSectionChange, bookedCount }: SidebarProps) {
  const handleClick = (id: string) => {
    onSectionChange(id);
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
        className={cn(
          'fixed left-0 top-14 bottom-0 w-64 bg-white border-r border-stone-200/60 z-30',
          'lg:static lg:translate-x-0 lg:z-auto lg:w-56 lg:flex-shrink-0',
          !open && 'max-lg:-translate-x-full'
        )}
        style={{ transform: undefined }} // let framer handle on mobile
      >
        <div className="p-4 space-y-1 h-full overflow-y-auto">
          <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold px-3 mb-3">
            Trip Outline
          </p>

          {sections.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => handleClick(id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer',
                activeSection === id
                  ? 'bg-brand-50 text-brand-700 shadow-sm'
                  : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
              )}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              <ChevronRight className={cn(
                'h-3.5 w-3.5 transition-transform',
                activeSection === id && 'text-brand-500'
              )} />
            </button>
          ))}

          {/* Booked items count */}
          {bookedCount > 0 && (
            <div className="mt-6 mx-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <p className="text-xs font-semibold text-emerald-800">
                {bookedCount} item{bookedCount > 1 ? 's' : ''} booked
              </p>
              <p className="text-[10px] text-emerald-600 mt-0.5">
                Your trip is taking shape!
              </p>
            </div>
          )}

          {/* Trip info */}
          <div className="mt-6 mx-3 p-3 rounded-xl bg-stone-50 border border-stone-100 space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Trip Details</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <Calendar className="h-3 w-3 text-stone-400" />
                Mar 15 – 19, 2026
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <Users className="h-3 w-3 text-stone-400" />
                2 travelers
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <MapPin className="h-3 w-3 text-stone-400" />
                New York City
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
