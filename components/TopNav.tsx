'use client';

import { Compass, MapPin, Bookmark, CreditCard, User, Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TopNavProps {
  onLogoClick: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  showSidebarToggle: boolean;
}

export default function TopNav({ onLogoClick, sidebarOpen, onToggleSidebar, showSidebarToggle }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/60 bg-white/70 backdrop-blur-xl">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          {showSidebarToggle && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              onClick={onToggleSidebar}
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          )}
          <button onClick={onLogoClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-emerald-500 shadow-sm">
              <Compass className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-stone-900">
              Odiss<span className="text-gradient">AI</span>
            </span>
          </button>
        </div>

        {/* Center nav — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { icon: Sparkles, label: 'Trips' },
            { icon: Bookmark, label: 'Saved' },
            { icon: CreditCard, label: 'Billing' },
          ].map(({ icon: Icon, label }) => (
            <Button key={label} variant="ghost" size="sm" className="gap-1.5 text-stone-500 hover:text-stone-900">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Button>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="h-4 w-4 text-stone-500" />
          </Button>
        </div>
      </div>
    </header>
  );
}
