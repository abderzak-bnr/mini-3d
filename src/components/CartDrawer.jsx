import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Sparkles, 
  CheckCircle,
  AlertCircle 
} from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  total,
  currency 
}) {
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSimulateOrder = () => {
    setOrderSubmitted(true);
    setTimeout(() => {
      onClearCart();
      setOrderSubmitted(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Slide-Up Bottom Drawer */}
      <div className="relative w-full max-h-[85dvh] bg-luxury-bg border-t border-luxury-border/90 rounded-t-[32px] shadow-2xl flex flex-col z-10 overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Top Handle / Drag bar */}
        <div className="w-full flex justify-center pt-3 pb-1" onClick={onClose}>
          <div className="w-12 h-1.5 bg-luxury-borderLight rounded-full cursor-pointer hover:bg-luxury-gold/50 transition-colors" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 py-3 flex items-center justify-between border-b border-luxury-border/60">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-luxury-goldMuted border border-luxury-gold/40 flex items-center justify-center text-luxury-gold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-luxury-text">
                سلة أطباقك المختارة
              </h3>
              <span className="text-xs text-luxury-textMuted">
                {cart.length === 0 ? 'السلة فارغة' : `${cart.reduce((sum, i) => sum + i.quantity, 0)} عناصر مختارة`}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-luxury-card border border-luxury-border hover:border-luxury-gold text-luxury-textMuted hover:text-luxury-text transition-colors"
            title="إغلاق السلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Success Simulation State */}
        {orderSubmitted ? (
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-luxury-text mb-1">
              تم تسجيل الطلب التجريبي بنجاح!
            </h4>
            <p className="text-xs text-luxury-textMuted max-w-xs leading-relaxed">
              هذه مجرد تجربة عرض واستعراض لواجهة القائمة ثلاثية الأبعاد (Prototype) دون دفع حقيقي. شكراً لتجربتك!
            </p>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[48vh]">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-luxury-textMuted">
                  <div className="text-4xl mb-3">🍽️</div>
                  <p className="text-sm font-semibold">لم تقم بإضافة أي أطباق بعد</p>
                  <p className="text-xs text-luxury-textMuted/70 mt-1">تصفح القائمة ثلاثية الأبعاد واختر أطباقك المفضلة</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size.id}`}
                    className="flex items-center gap-3 p-3 bg-luxury-card border border-luxury-border/80 rounded-2xl shadow-sm"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={item.poster}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-luxury-border shrink-0"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-luxury-text truncate">
                        {item.name}
                      </h4>
                      <div className="text-[11px] text-luxury-gold mt-0.5 truncate">
                        {item.size.name}
                      </div>
                      <div className="text-xs font-bold text-luxury-text mt-1">
                        {(item.unitPrice * item.quantity).toLocaleString('fr-DZ')} {currency}
                      </div>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center bg-luxury-bg border border-luxury-border rounded-xl p-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.size.id, item.quantity - 1)}
                          className="w-8 h-8 min-h-[44px] min-w-[44px] flex items-center justify-center text-luxury-textMuted hover:text-luxury-text active:scale-90 transition-all"
                          title="إنقاص الكمية"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>

                        <span className="w-7 text-center text-xs font-bold text-luxury-text">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => onUpdateQuantity(item.id, item.size.id, item.quantity + 1)}
                          className="w-8 h-8 min-h-[44px] min-w-[44px] flex items-center justify-center text-luxury-gold hover:text-luxury-goldLight active:scale-90 transition-all"
                          title="زيادة الكمية"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id, item.size.id)}
                        className="w-8 h-8 min-h-[44px] min-w-[44px] flex items-center justify-center text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                        title="حذف من السلة"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer Summary */}
            {cart.length > 0 && (
              <div className="p-4 bg-luxury-cardMuted border-t border-luxury-border/80 safe-bottom">
                <div className="flex items-center justify-between mb-2 text-xs text-luxury-textMuted">
                  <span>المجموع الفرعي:</span>
                  <span className="font-bold text-luxury-text">
                    {total.toLocaleString('fr-DZ')} {currency}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-3 text-sm font-black text-luxury-text">
                  <span>الإجمالي النهائي:</span>
                  <span className="text-lg text-luxury-gold">
                    {total.toLocaleString('fr-DZ')} {currency}
                  </span>
                </div>

                {/* Prototype Notice */}
                <div className="flex items-center gap-1.5 p-2 bg-luxury-bg/70 border border-luxury-border/60 rounded-xl mb-3 text-[10px] text-luxury-textMuted">
                  <AlertCircle className="w-3.5 h-3.5 text-luxury-gold shrink-0" />
                  <span>تنبيه: النموذج تجريبي فقط لمعاينة التصميم وتجربة 3D بدون دفع أو طلب حقيقي.</span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={onClearCart}
                    className="px-3 py-3 min-h-[48px] rounded-2xl border border-luxury-border hover:border-rose-500/50 text-luxury-textMuted hover:text-rose-400 text-xs font-semibold transition-colors active:scale-95"
                  >
                    تفريغ السلة
                  </button>

                  <button
                    onClick={handleSimulateOrder}
                    className="flex-1 flex items-center justify-center gap-2 py-3 min-h-[48px] rounded-2xl font-bold text-sm text-luxury-bg bg-gradient-to-r from-luxury-gold via-luxury-goldLight to-luxury-gold shadow-gold-sm hover:opacity-95 active:scale-95 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>تأكيد الطلب التجريبي</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
