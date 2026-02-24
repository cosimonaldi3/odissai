'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  CreditCard, Lock, Check, Plane, Building2, MapPin, Shield, PartyPopper,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getItemById } from '@/data/tripData';
import type { Flight, Hotel, Activity } from '@/data/tripData';
import Confetti from '@/components/Confetti';

interface BookingModalProps {
  open: boolean;
  itemId: string | null;
  onClose: () => void;
  onConfirm: (id: string) => void;
  isBooked: boolean;
}

export default function BookingModal({ open, itemId, onClose, onConfirm, isBooked }: BookingModalProps) {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const item = itemId ? getItemById(itemId) : null;

  // Reset on open
  useEffect(() => {
    if (open) {
      setStep(isBooked ? 'success' : 'details');
      setCardNumber('');
      setExpiry('');
      setCvc('');
    }
  }, [open, isBooked]);

  const handlePay = useCallback(() => {
    setStep('processing');
    setTimeout(() => {
      if (itemId) onConfirm(itemId);
      setStep('success');
    }, 1500);
  }, [itemId, onConfirm]);

  if (!item) return null;

  const price = item.category === 'hotel'
    ? (item as Hotel).totalPrice
    : (item as Flight | Activity).price;

  const itemName = item.category === 'flight'
    ? `${(item as Flight).airline} — ${(item as Flight).fromCode} → ${(item as Flight).toCode}`
    : item.category === 'hotel'
    ? (item as Hotel).name
    : item.name;

  const getCategoryIcon = () => {
    switch (item.category) {
      case 'flight': return Plane;
      case 'hotel': return Building2;
      case 'activity': return MapPin;
      default: return MapPin;
    }
  };
  const Icon = getCategoryIcon();

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md">
        <AnimatePresence mode="wait">
          {/* ── DETAILS STEP ── */}
          {step === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <DialogHeader>
                <DialogTitle>Complete Booking</DialogTitle>
                <DialogDescription>Review details and confirm your booking</DialogDescription>
              </DialogHeader>

              {/* Item summary */}
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-100 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-stone-200">
                    <Icon className="h-5 w-5 text-stone-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-stone-900 text-sm">{itemName}</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {'provider' in item ? item.provider : ''}
                    </p>
                  </div>
                </div>

                {/* Price breakdown */}
                <div className="pt-3 border-t border-stone-200 space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Base price</span>
                    <span className="text-stone-700">${price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Taxes & fees</span>
                    <span className="text-stone-700">${Math.round(price * 0.12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold pt-1.5 border-t border-stone-200">
                    <span className="text-stone-900">Total</span>
                    <span className="text-stone-900">${Math.round(price * 1.12).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Payment form */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <Lock className="h-3 w-3" />
                  <span>Secure payment — Demo mode</span>
                </div>
                <div className="space-y-2">
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                    <Input
                      placeholder="4242 4242 4242 4242"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      placeholder="MM / YY"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                    <Input
                      placeholder="CVC"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handlePay} className="w-full gap-2" size="lg">
                <Lock className="h-4 w-4" />
                Pay ${Math.round(price * 1.12).toLocaleString()}
              </Button>

              <p className="text-[10px] text-center text-stone-400">
                This is a demo. No real payment will be processed.
              </p>
            </motion.div>
          )}

          {/* ── PROCESSING STEP ── */}
          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center gap-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-10 h-10 border-3 border-stone-200 border-t-brand-600 rounded-full"
                style={{ borderWidth: 3 }}
              />
              <p className="text-sm font-medium text-stone-700">Processing payment…</p>
              <p className="text-xs text-stone-400">Please wait a moment</p>
            </motion.div>
          )}

          {/* ── SUCCESS STEP ── */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 flex flex-col items-center gap-4 relative"
            >
              <Confetti />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"
              >
                <Check className="h-8 w-8 text-emerald-600" />
              </motion.div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-stone-900">Booking Confirmed!</h3>
                <p className="text-sm text-stone-500 mt-1">(Mock) This is a demo booking</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="success" className="gap-1">
                  <Shield className="h-3 w-3" />
                  Confirmed
                </Badge>
                <Badge variant="secondary">
                  Ref: ODS-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                </Badge>
              </div>
              <Button onClick={onClose} variant="outline" className="mt-2">
                Close
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
