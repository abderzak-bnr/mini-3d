import React from 'react';
import { Clock, Sparkles, Utensils } from 'lucide-react';

export default function Header() {
  return (
    <header className="safe-top px-4 pt-3 pb-2.5 flex items-center justify-between border-b border-brand-border bg-brand-surface sticky top-0 z-30 select-none shadow-sm">
      {/* Brand & Open Status */}
      <div className="flex items-center gap-3">
        {/* Crisp Logo */}
        <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center text-white shadow-sm shrink-0 border border-brand-redDark">
          <Utensils className="w-5 h-5 text-white stroke-[2.5]" />
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base font-black text-brand-text tracking-wide leading-tight font-cairo">
              رويال برغر & غريل
            </h1>
            <span className="text-[10px] text-brand-red font-bold px-2 py-0.5 rounded-full bg-brand-redLight border border-brand-redBorder">
              وجبات سريعة
            </span>
          </div>

          <div className="flex items-center gap-2 mt-0.5">
            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              مفتوح الآن
            </span>
            <span className="text-brand-border">•</span>
            <span className="text-[11px] text-brand-muted font-medium flex items-center gap-1">
              <Clock className="w-3 h-3 text-brand-muted" />
              15 - 25 دقيقة
            </span>
          </div>
        </div>
      </div>

      {/* AR Live Experience Badge */}
      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-redLight border border-brand-redBorder text-brand-red text-xs font-bold shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-brand-red" />
        <span className="hidden sm:inline">واقع معزز</span>
        <span>AR</span>
      </div>
    </header>
  );
}
