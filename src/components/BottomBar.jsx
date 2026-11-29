import React from 'react';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

export default function BottomBar({ 
  cartCount, 
  cartTotal, 
  currency, 
  onOpenCart,
  justAdded 
}) {
  if (cartCount === 0) return null;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-brand-border safe-bottom px-4 pt-2.5 pb-2 shadow-lg select-none animate-in slide-in-from-bottom duration-200">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Cart Counter & Total */}
        <div 
          onClick={onOpenCart}
          className="flex items-center gap-2.5 cursor-pointer p-1"
        >
          <div className={`relative w-11 h-11 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-sm transition-transform ${
            justAdded ? 'scale-110' : ''
          }`}>
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-brand-text text-white text-[10px] font-black flex items-center justify-center border-2 border-white shadow-xs">
              {cartCount}
            </span>
          </div>

          <div className="text-right">
            <span className="block text-[10px] text-brand-muted font-bold">
              إجمالي السلة
            </span>
            <div className="flex items-baseline gap-0.5">
              <span className="font-black text-base text-brand-text">
                {cartTotal.toLocaleString('fr-DZ')}
              </span>
              <span className="text-[11px] font-bold text-brand-muted">
                {currency}
              </span>
            </div>
          </div>
        </div>

        {/* View Cart / Checkout Button */}
        <button
          onClick={onOpenCart}
          className="flex-1 flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl font-extrabold text-sm text-white bg-brand-red hover:bg-brand-redDark shadow-red-btn active:scale-98 transition-all"
        >
          <span>عرض السلة والطلب</span>
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </footer>
  );
}
