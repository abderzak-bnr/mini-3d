import React from 'react';
import { Flame, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

export default function DetailsCard({ 
  item, 
  selectedSize, 
  onSelectSize, 
  currentPrice 
}) {
  return (
    <div className="px-4 py-2 select-none">
      <div className="bg-gradient-to-b from-luxury-card to-luxury-cardMuted border border-luxury-border/80 rounded-3xl p-4 sm:p-5 shadow-luxury-card relative overflow-hidden">
        {/* Subtle golden ambient corner light */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 blur-3xl pointer-events-none" />

        {/* Header Tags & Live Price */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-luxury-goldMuted border border-luxury-gold/40 text-luxury-gold">
                <Sparkles className="w-3 h-3 text-luxury-gold" />
                {item.badge}
              </span>

              {item.isChefSpecial && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 border border-amber-500/30 text-amber-300">
                  <Flame className="w-3 h-3 text-amber-400" />
                  اختيار الشيف
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-extrabold text-luxury-text leading-snug">
              {item.name}
            </h2>
          </div>

          {/* Price Tag in Algerian Dinars */}
          <div className="text-left shrink-0 bg-luxury-bg/80 border border-luxury-border/90 px-3 py-1.5 rounded-2xl shadow-inner">
            <span className="block text-[10px] text-luxury-textMuted uppercase font-semibold">
              السعر
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-black text-luxury-gold tracking-tight">
                {currentPrice.toLocaleString('fr-DZ')}
              </span>
              <span className="text-xs font-bold text-luxury-goldLight">
                {item.currency}
              </span>
            </div>
          </div>
        </div>

        {/* Nutritional & Prep Info Pills */}
        <div className="flex items-center gap-4 py-1.5 text-xs text-luxury-textMuted border-y border-luxury-border/50 my-2.5">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-luxury-gold" />
            <span>وقت التحضير: <strong className="text-luxury-text">{item.prepTime}</strong></span>
          </div>
          <span className="text-luxury-border">•</span>
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>السعرات: <strong className="text-luxury-text">{item.calories}</strong></span>
          </div>
        </div>

        {/* Dish Description */}
        <p className="text-xs sm:text-sm text-luxury-textMuted leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Customization Options: Size Selection (Changes the price) */}
        {item.sizes && item.sizes.length > 0 && (
          <div className="mt-3 pt-3 border-t border-luxury-border/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-luxury-text flex items-center gap-1.5">
                <span>تخصيص الحجم والكمية:</span>
                <span className="text-[10px] text-luxury-gold font-normal">(يغير السعر تلقائياً)</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {item.sizes.map((size) => {
                const isSelected = selectedSize.id === size.id;
                return (
                  <button
                    key={size.id}
                    onClick={() => onSelectSize(size)}
                    className={`flex items-center justify-between px-3 py-2.5 min-h-[48px] rounded-2xl text-xs font-semibold transition-all duration-200 active:scale-95 text-right ${
                      isSelected
                        ? 'bg-luxury-gold/15 border-2 border-luxury-gold text-luxury-text shadow-gold-sm'
                        : 'bg-luxury-bg/70 border border-luxury-border text-luxury-textMuted hover:border-luxury-borderLight hover:text-luxury-text'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                        isSelected 
                          ? 'border-luxury-gold bg-luxury-gold text-luxury-bg' 
                          : 'border-luxury-borderLight bg-transparent'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3 h-3 text-luxury-bg stroke-[3]" />}
                      </div>
                      <span className={isSelected ? 'text-luxury-goldLight font-bold' : ''}>
                        {size.name}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-luxury-gold">
                      {size.priceOffset > 0 ? `+${size.priceOffset} دج` : 'أساسي'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
