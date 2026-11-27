import React from 'react';
import { ShoppingBag, Plus, Sparkles } from 'lucide-react';

export default function BottomBar({ 
  currentPrice, 
  currency, 
  onAddToCart, 
  cartCount, 
  cartTotal, 
  onOpenCart,
  justAdded 
}) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-luxury-bg/95 backdrop-blur-xl border-t border-luxury-border/80 safe-bottom px-4 pt-2.5 pb-2 shadow-2xl select-none">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Floating Cart Button (Appears and pulses when cart has items) */}
        {cartCount > 0 && (
          <button
            onClick={onOpenCart}
            aria-label={`عرض سلة الطلبات (${cartCount} عناصر، الإجمالي ${cartTotal} دج)`}
            className={`relative flex items-center gap-2 px-3.5 py-2.5 min-h-[48px] rounded-2xl bg-luxury-card border border-luxury-gold/50 shadow-gold-sm transition-all duration-300 active:scale-95 ${
              justAdded ? 'animate-bounce border-luxury-gold ring-2 ring-luxury-gold/40' : 'animate-pulse-subtle'
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-luxury-gold" />
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-r from-amber-500 to-luxury-gold text-luxury-bg text-[10px] font-black flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            </div>

            <div className="text-right">
              <span className="block text-[9px] text-luxury-textMuted leading-none">
                السلة
              </span>
              <span className="text-xs font-black text-luxury-goldLight whitespace-nowrap">
                {cartTotal.toLocaleString('fr-DZ')} {currency}
              </span>
            </div>
          </button>
        )}

        {/* Current Item Price Info (when cart is empty or side-by-side) */}
        {cartCount === 0 && (
          <div className="text-right pr-1">
            <span className="block text-[10px] text-luxury-textMuted uppercase font-semibold">
              السعر الإجمالي
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-luxury-gold tracking-tight">
                {currentPrice.toLocaleString('fr-DZ')}
              </span>
              <span className="text-xs font-bold text-luxury-goldLight">
                {currency}
              </span>
            </div>
          </div>
        )}

        {/* Primary "Add to Cart" Button */}
        <button
          onClick={onAddToCart}
          className="flex-1 flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl font-extrabold text-sm sm:text-base text-luxury-bg bg-gradient-to-r from-luxury-gold via-luxury-goldLight to-luxury-gold shadow-gold-glow hover:shadow-gold-sm active:scale-[0.98] transition-all duration-200"
        >
          <Plus className="w-5 h-5 stroke-[3]" />
          <span>أضف إلى السلة</span>
          {cartCount > 0 && (
            <span className="text-xs opacity-80 border-r border-luxury-bg/30 pr-2 mr-1">
              {currentPrice.toLocaleString('fr-DZ')} {currency}
            </span>
          )}
        </button>
      </div>
    </footer>
  );
}
