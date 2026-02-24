'use client';

import { motion } from 'framer-motion';
import {
  Plane, Building2, Clock, MapPin, Star, Shield, ArrowRight,
  CreditCard, Pencil, RefreshCw, Plus, Check, Users, Wifi,
  Coffee, Utensils, Dumbbell, Bath, Eye, ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Flight, Hotel, Activity, TripItem } from '@/data/tripData';

interface ItemCardProps {
  item: TripItem;
  isBooked: boolean;
  onBook: (id: string) => void;
  onReplace: (id: string, category: string) => void;
  onModify: (id: string) => void;
  index?: number;
}

function getBadgeVariant(badge: string): 'default' | 'success' | 'warning' | 'premium' | 'secondary' {
  const lower = badge.toLowerCase();
  if (lower.includes('best') || lower.includes('popular') || lower.includes('must')) return 'warning';
  if (lower.includes('free') || lower.includes('nonstop') || lower.includes('refundable')) return 'success';
  if (lower.includes('vip') || lower.includes('premium') || lower.includes('private') || lower.includes('iconic') || lower.includes('legendary') || lower.includes('exclusive')) return 'premium';
  if (lower.includes('cheap') || lower.includes('discount')) return 'default';
  return 'secondary';
}

function getCategoryColor(category: string) {
  switch (category) {
    case 'flight': return 'border-l-blue-400';
    case 'hotel': return 'border-l-purple-400';
    case 'activity': return 'border-l-emerald-400';
    default: return 'border-l-stone-300';
  }
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'flight': return Plane;
    case 'hotel': return Building2;
    case 'activity': return MapPin;
    default: return MapPin;
  }
}

// ─── FLIGHT CARD ─────────────────────────────────────────────

function FlightCardContent({ flight }: { flight: Flight }) {
  return (
    <div className="space-y-3">
      {/* Route */}
      <div className="flex items-center gap-3">
        <div className="text-center">
          <p className="text-lg font-bold text-stone-900">{flight.departureTime}</p>
          <p className="text-xs text-stone-500">{flight.fromCode}</p>
        </div>
        <div className="flex-1 flex items-center gap-1">
          <div className="h-px flex-1 bg-stone-200" />
          <div className="flex flex-col items-center px-2">
            <Plane className="h-3.5 w-3.5 text-stone-400 rotate-45" />
            <span className="text-[10px] text-stone-400 mt-0.5">{flight.duration}</span>
          </div>
          <div className="h-px flex-1 bg-stone-200" />
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-stone-900">{flight.arrivalTime}</p>
          <p className="text-xs text-stone-500">{flight.toCode}</p>
        </div>
      </div>
      {/* Meta */}
      <div className="flex items-center gap-3 text-xs text-stone-500">
        <span>{flight.airline}</span>
        <span className="text-stone-300">·</span>
        <span>{flight.class}</span>
        <span className="text-stone-300">·</span>
        <span>{flight.stops === 0 ? 'Nonstop' : `${flight.stops} stop (${flight.stopCity})`}</span>
      </div>
    </div>
  );
}

// ─── HOTEL CARD ──────────────────────────────────────────────

function HotelCardContent({ hotel }: { hotel: Hotel }) {
  const amenityIcons: Record<string, React.ReactNode> = {
    'Free WiFi': <Wifi className="h-3 w-3" />,
    'Free breakfast': <Coffee className="h-3 w-3" />,
    'Restaurant': <Utensils className="h-3 w-3" />,
    'Fitness center': <Dumbbell className="h-3 w-3" />,
    'Gym': <Dumbbell className="h-3 w-3" />,
    'Spa': <Bath className="h-3 w-3" />,
  };

  return (
    <div className="space-y-3">
      {/* Color block placeholder for "image" */}
      <div className={cn(
        'h-24 rounded-lg flex items-center justify-center',
        hotel.tier === 'budget' ? 'bg-gradient-to-br from-stone-100 to-stone-200' :
        hotel.tier === 'mid' ? 'bg-gradient-to-br from-brand-50 to-purple-50' :
        'bg-gradient-to-br from-amber-50 to-rose-50'
      )}>
        <Building2 className="h-8 w-8 text-stone-300" />
      </div>
      {/* Info */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-xs text-stone-500">{hotel.rating} ({hotel.reviewCount.toLocaleString()})</span>
        </div>
        <p className="text-xs text-stone-500 flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {hotel.neighborhood}
        </p>
      </div>
      <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{hotel.description}</p>
      {/* Amenities */}
      <div className="flex flex-wrap gap-1.5">
        {hotel.amenities.slice(0, 4).map(a => (
          <span key={a} className="inline-flex items-center gap-1 text-[10px] text-stone-500 bg-stone-50 px-2 py-0.5 rounded-md">
            {amenityIcons[a] || <Check className="h-3 w-3" />}
            {a}
          </span>
        ))}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xs text-stone-400">${hotel.pricePerNight}/night ×</span>
        <span className="text-xs text-stone-400">{hotel.nights} nights</span>
      </div>
    </div>
  );
}

// ─── ACTIVITY CARD ───────────────────────────────────────────

function ActivityCardContent({ activity }: { activity: Activity }) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-stone-600 leading-relaxed">{activity.description}</p>
      <div className="flex items-center gap-3 text-xs text-stone-500">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {activity.duration}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {activity.location}
        </span>
      </div>
    </div>
  );
}

// ─── MAIN ITEM CARD ──────────────────────────────────────────

export default function ItemCard({ item, isBooked, onBook, onReplace, onModify, index = 0 }: ItemCardProps) {
  const Icon = getCategoryIcon(item.category);
  const price = item.category === 'hotel' ? (item as Hotel).totalPrice : (item as Flight | Activity).price;
  const provider = 'provider' in item ? item.provider : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
    >
      <Card className={cn(
        'border-l-4 card-hover overflow-hidden',
        getCategoryColor(item.category),
        isBooked && 'ring-2 ring-emerald-200 border-l-emerald-500'
      )}>
        <CardContent className="p-5">
          {/* Header row */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {isBooked && (
                  <Badge variant="success" className="text-[10px] px-1.5 py-0">
                    <Check className="h-3 w-3 mr-0.5" />
                    Booked
                  </Badge>
                )}
                <span className="text-[10px] text-stone-400 bg-stone-50 px-1.5 py-0.5 rounded font-medium uppercase tracking-wide">
                  {provider}
                </span>
              </div>
              <h4 className="font-semibold text-stone-900 truncate">
                {item.category === 'flight'
                  ? `${(item as Flight).airline} — ${(item as Flight).from} → ${(item as Flight).to}`
                  : item.category === 'hotel'
                  ? (item as Hotel).name
                  : item.name}
              </h4>
            </div>
            <div className="text-right flex-shrink-0 ml-3">
              <p className="text-lg font-bold text-stone-900">${price.toLocaleString()}</p>
              {item.category === 'hotel' && (
                <p className="text-[10px] text-stone-400">total stay</p>
              )}
              {item.category === 'flight' && (
                <p className="text-[10px] text-stone-400">per person</p>
              )}
              {item.category === 'activity' && price === 0 && (
                <p className="text-[10px] text-emerald-600 font-medium">FREE</p>
              )}
            </div>
          </div>

          {/* Category-specific content */}
          {item.category === 'flight' && <FlightCardContent flight={item as Flight} />}
          {item.category === 'hotel' && <HotelCardContent hotel={item as Hotel} />}
          {item.category === 'activity' && <ActivityCardContent activity={item as Activity} />}

          {/* Badges */}
          {item.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {item.badges.map(badge => (
                <Badge key={badge} variant={getBadgeVariant(badge)} className="text-[10px]">
                  {badge}
                </Badge>
              ))}
              {'refundable' in item && (item as Flight).refundable && (
                <Badge variant="success" className="text-[10px]">
                  <Shield className="h-2.5 w-2.5 mr-0.5" />
                  Refundable
                </Badge>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-stone-100">
            <Button
              size="sm"
              variant={isBooked ? 'success' : 'default'}
              onClick={() => onBook(item.id)}
              disabled={isBooked}
              className="gap-1"
            >
              {isBooked ? (
                <><Check className="h-3 w-3" /> Booked</>
              ) : (
                <><CreditCard className="h-3 w-3" /> Book</>
              )}
            </Button>
            <Button size="sm" variant="outline" onClick={() => onModify(item.id)} className="gap-1">
              <Pencil className="h-3 w-3" /> Modify
            </Button>
            <Button size="sm" variant="outline" onClick={() => onReplace(item.id, item.category)} className="gap-1">
              <RefreshCw className="h-3 w-3" /> Replace
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
