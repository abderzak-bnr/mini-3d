import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  CheckCircle2, 
  AlertCircle,
  Sparkles 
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
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-200"
      />

      {/* Slide-Up Bottom Drawer */}
      <div className="relative w-full max-h-[85dvh] bg-white border-t border-brand-border rounded-t-3xl shadow-2xl flex flex-col z-10 overflow-hidden animate-in slide-in-from-bottom duration-250">
        {/* Top Handle */}
        <div className="w-full flex justify-center pt-3 pb-1" onClick={onClose}>
          <div className="w-12 h-1.5 bg-brand-border rounded-full cursor-pointer hover:bg-brand-red/50 transition-colors" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 py-3 flex items-center justify-between border-b border-brand-border bg-brand-bg">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-redLight border border-brand-redBorder flex items-center justify-center text-brand-red font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-brand-text">
                سلة الطلبات
              </h3>
              <span className="text-xs text-brand-muted">
                {cart.length === 0 ? 'السلة فارغة' : `${cart.reduce((sum, i) => sum + i.quantity, 0)} وجبات مختارة`}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white border border-brand-border hover:border-brand-red text-brand-muted hover:text-brand-text transition-colors shadow-xs"
            title="إغلاق السلة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Order Success Simulation State */}
        {orderSubmitted ? (
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mb-3 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-black text-lg text-brand-text mb-1">
              تم تسجيل الطلب بنجاح!
            </h4>
            <p className="text-xs text-brand-muted max-w-xs leading-relaxed">
              هذه تجربة استعراضية تفاعلية لواجهة القائمة ثلاثية الأبعاد و AR دون دفع حقيقي. شكراً لتجربتك!
            </p>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 max-h-[46vh]">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-brand-muted">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-2xl bg-brand-bg border border-brand-border flex items-center justify-center text-brand-muted">
                    <ShoppingBag className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <p className="font-bold text-sm">لم تقم بإضافة أي أطباق بعد</p>
                  <p className="text-xs text-brand-muted mt-1">تصفح القائمة واختر أطباقك المفضلة</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size.id}`}
                    className="flex items-center gap-3 p-3 bg-brand-bg border border-brand-border rounded-xl"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={item.poster}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover border border-brand-border shrink-0"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-brand-text truncate">
                        {item.name}
                      </h4>
                      <div className="text-[11px] text-brand-red font-semibold mt-0.5 truncate">
                        {item.size.name}
                      </div>
                      <div className="font-black text-xs text-brand-text mt-1">
                        {(item.unitPrice * item.quantity).toLocaleString('fr-DZ')} {currency}
                      </div>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center bg-white border border-brand-border rounded-lg p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.size.id, item.quantity - 1)}
                          className="w-7 h-7 min-h-[38px] min-w-[38px] flex items-center justify-center text-brand-muted hover:text-brand-text active:scale-90"
                          title="إنقاص"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>

                        <span className="w-6 text-center text-xs font-black text-brand-text">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => onUpdateQuantity(item.id, item.size.id, item.quantity + 1)}
                          className="w-7 h-7 min-h-[38px] min-w-[38px] flex items-center justify-center text-brand-red active:scale-90"
                          title="زيادة"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id, item.size.id)}
                        className="w-8 h-8 min-h-[38px] min-w-[38px] flex items-center justify-center text-brand-muted hover:text-brand-red"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-4 bg-white border-t border-brand-border safe-bottom">
                <div className="flex items-center justify-between mb-1.5 text-xs text-brand-muted">
                  <span>المجموع الفرعي:</span>
                  <span className="font-bold text-brand-text">
                    {total.toLocaleString('fr-DZ')} {currency}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-3 text-sm font-black text-brand-text">
                  <span>الإجمالي النهائي:</span>
                  <span className="text-xl text-brand-red font-black">
                    {total.toLocaleString('fr-DZ')} {currency}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={onClearCart}
                    className="px-3 py-3 min-h-[46px] rounded-xl border border-brand-border hover:border-brand-red text-brand-muted hover:text-brand-red text-xs font-bold transition-colors"
                  >
                    تفريغ
                  </button>

                  <button
                    onClick={handleSimulateOrder}
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 min-h-[46px] rounded-xl font-black text-sm text-white bg-brand-red hover:bg-brand-redDark shadow-red-btn active:scale-98 transition-all"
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
