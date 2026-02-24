'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Calendar, Users, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { getItemById } from '@/data/tripData';
import type { Flight, Hotel, Activity } from '@/data/tripData';

interface ModifyDrawerProps {
  open: boolean;
  itemId: string | null;
  onClose: () => void;
}

export default function ModifyDrawer({ open, itemId, onClose }: ModifyDrawerProps) {
  const item = itemId ? getItemById(itemId) : null;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) setSaved(false);
  }, [open]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => onClose(), 800);
  };

  const itemName = item
    ? item.category === 'flight'
      ? `${(item as Flight).airline}`
      : item.category === 'hotel'
      ? (item as Hotel).name
      : item.name
    : '';

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white border-l border-stone-200 shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-stone-900">Modify</h2>
                  <p className="text-sm text-stone-500">{itemName}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {item && (
                <div className="space-y-4">
                  {/* Common fields */}
                  {item.category === 'flight' && (
                    <>
                      <FieldGroup label="Travel Date" icon={Calendar}>
                        <Input defaultValue={(item as Flight).date} />
                      </FieldGroup>
                      <FieldGroup label="Departure Time" icon={Clock}>
                        <Input defaultValue={(item as Flight).departureTime} />
                      </FieldGroup>
                      <FieldGroup label="Class" icon={Users}>
                        <select
                          defaultValue={(item as Flight).class}
                          className="flex h-10 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                        >
                          <option>Economy</option>
                          <option>Economy Plus</option>
                          <option>Business</option>
                          <option>First Class</option>
                        </select>
                      </FieldGroup>
                      <FieldGroup label="Passengers" icon={Users}>
                        <Input type="number" defaultValue="2" min="1" max="9" />
                      </FieldGroup>
                    </>
                  )}

                  {item.category === 'hotel' && (
                    <>
                      <FieldGroup label="Check-in Date" icon={Calendar}>
                        <Input defaultValue="2026-03-15" type="date" />
                      </FieldGroup>
                      <FieldGroup label="Check-out Date" icon={Calendar}>
                        <Input defaultValue="2026-03-19" type="date" />
                      </FieldGroup>
                      <FieldGroup label="Rooms" icon={Users}>
                        <Input type="number" defaultValue="1" min="1" max="5" />
                      </FieldGroup>
                      <FieldGroup label="Guests" icon={Users}>
                        <Input type="number" defaultValue="2" min="1" max="9" />
                      </FieldGroup>
                      <FieldGroup label="Special Requests" icon={MapPin}>
                        <textarea
                          placeholder="e.g., High floor, quiet room..."
                          className="flex min-h-[80px] w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                        />
                      </FieldGroup>
                    </>
                  )}

                  {item.category === 'activity' && (
                    <>
                      <FieldGroup label="Date" icon={Calendar}>
                        <Input defaultValue={`2026-03-${14 + (item as Activity).day}`} type="date" />
                      </FieldGroup>
                      <FieldGroup label="Preferred Time" icon={Clock}>
                        <select
                          defaultValue={(item as Activity).timeOfDay}
                          className="flex h-10 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                        >
                          <option value="morning">Morning</option>
                          <option value="afternoon">Afternoon</option>
                          <option value="evening">Evening</option>
                        </select>
                      </FieldGroup>
                      <FieldGroup label="Participants" icon={Users}>
                        <Input type="number" defaultValue="2" min="1" max="20" />
                      </FieldGroup>
                      <FieldGroup label="Notes" icon={MapPin}>
                        <textarea
                          placeholder="Any preferences or requirements..."
                          className="flex min-h-[80px] w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                        />
                      </FieldGroup>
                    </>
                  )}

                  {/* Save button */}
                  <div className="pt-4">
                    <Button
                      onClick={handleSave}
                      className="w-full gap-2"
                      variant={saved ? 'success' : 'default'}
                      size="lg"
                    >
                      {saved ? (
                        <><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>✓</motion.span> Saved!</>
                      ) : (
                        <><Save className="h-4 w-4" /> Save Changes</>
                      )}
                    </Button>
                  </div>

                  <p className="text-[10px] text-center text-stone-400">
                    Changes are for demo purposes only.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Helper field group component
function FieldGroup({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-xs font-medium text-stone-600">
        <Icon className="h-3 w-3 text-stone-400" />
        {label}
      </label>
      {children}
    </div>
  );
}
