import React from 'react';
import { Box, LayoutList, Sparkles } from 'lucide-react';

export default function Header({ viewMode, setViewMode }) {
  return (
    <header className="safe-top px-4 pt-3 pb-2.5 flex items-center justify-between border-b border-luxury-border/80 bg-luxury-bg/95 backdrop-blur-md sticky top-0 z-30 select-none">
      {/* Brand & Open Status */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-luxury-goldDark via-luxury-gold to-luxury-goldLight p-[1px] shadow-gold-sm">
          <div className="w-full h-full bg-luxury-card rounded-[11px] flex items-center justify-center">
            <span className="text-xl">👑</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base font-bold text-luxury-text tracking-wide leading-tight">
              رويال غورميه
            </h1>
            <span className="text-[10px] text-luxury-gold font-medium px-1.5 py-0.5 rounded-full bg-luxury-goldMuted border border-luxury-gold/30">
              3D
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-medium text-emerald-400">
              مفتوح الآن
            </span>
            <span className="text-[10px] text-luxury-textMuted">• تجربة تفاعلية</span>
          </div>
        </div>
      </div>

      {/* View Switcher Toggle (3D vs List) */}
      <div 
        role="tablist"
        aria-label="نمط العرض"
        className="flex items-center p-1 bg-luxury-cardMuted/90 border border-luxury-border rounded-2xl shadow-inner"
      >
        <button
          role="tab"
          aria-selected={viewMode === '3d'}
          onClick={() => setViewMode('3d')}
          className={`flex items-center gap-1.5 px-3 py-2 min-h-[44px] min-w-[44px] rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
            viewMode === '3d'
              ? 'bg-gradient-to-r from-luxury-gold to-luxury-goldLight text-luxury-bg shadow-gold-sm font-bold'
              : 'text-luxury-textMuted hover:text-luxury-text'
          }`}
          title="عرض ثلاثي الأبعاد 360°"
        >
          <Box className="w-4 h-4" />
          <span>3D</span>
        </button>

        <button
          role="tab"
          aria-selected={viewMode === 'list'}
          onClick={() => setViewMode('list')}
          className={`flex items-center gap-1.5 px-3 py-2 min-h-[44px] min-w-[44px] rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
            viewMode === 'list'
              ? 'bg-gradient-to-r from-luxury-gold to-luxury-goldLight text-luxury-bg shadow-gold-sm font-bold'
              : 'text-luxury-textMuted hover:text-luxury-text'
          }`}
          title="عرض القائمة السريعة"
        >
          <LayoutList className="w-4 h-4" />
          <span>القائمة</span>
        </button>
      </div>
    </header>
  );
}
