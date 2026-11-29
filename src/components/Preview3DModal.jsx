import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Rotate3d, 
  View, 
  Plus, 
  Ruler, 
  Lock, 
  Clock, 
  Flame, 
  Sparkles,
  CheckCircle2 
} from 'lucide-react';

export default function Preview3DModal({ 
  dish, 
  onClose, 
  onAddToCart, 
  onShowToast, 
  currency 
}) {
  const viewerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [selectedSize, setSelectedSize] = useState(dish?.sizes?.[0] || { id: 'default', name: 'عادي', priceOffset: 0 });

  useEffect(() => {
    if (!dish) return;
    setIsLoading(true);
    setLoadProgress(20);
    setSelectedSize(dish.sizes?.[0] || { id: 'default', name: 'عادي', priceOffset: 0 });
  }, [dish]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleProgress = (event) => {
      const progress = Math.round((event.detail.totalProgress || 0) * 100);
      setLoadProgress(progress);
    };

    const handleLoad = () => {
      setIsLoading(false);
      setLoadProgress(100);
    };

    viewer.addEventListener('progress', handleProgress);
    viewer.addEventListener('load', handleLoad);

    return () => {
      viewer.removeEventListener('progress', handleProgress);
      viewer.removeEventListener('load', handleLoad);
    };
  }, [dish?.glb]);

  if (!dish) return null;

  const currentPrice = dish.price + (selectedSize?.priceOffset || 0);

  const handleARClick = () => {
    const viewer = viewerRef.current;
    if (viewer && typeof viewer.activateAR === 'function') {
      try {
        viewer.activateAR();
      } catch (e) {
        onShowToast('ميزة الواقع المعزز (AR) تتطلب متصفح هاتف ذكي (Android / iOS).');
      }
    } else {
      onShowToast('ميزة الواقع المعزز (AR) تتطلب متصفح هاتف ذكي.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end sm:justify-center sm:items-center select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
      />

      {/* Modal Dialog */}
      <div className="relative w-full sm:max-w-md max-h-[90dvh] bg-white border border-brand-border rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col z-10 overflow-hidden animate-in slide-in-from-bottom duration-200">
        {/* Header */}
        <div className="px-5 py-3.5 flex items-center justify-between border-b border-brand-border bg-brand-bg">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-brand-redLight border border-brand-redBorder text-brand-red flex items-center justify-center font-bold text-xs">
              3D
            </span>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-brand-text truncate max-w-[200px]">
                {dish.name}
              </h3>
              <span className="text-[11px] text-brand-muted font-medium flex items-center gap-1">
                <Rotate3d className="w-3 h-3 text-brand-red" />
                معاينة تفاعلية 360°
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white border border-brand-border hover:border-brand-red text-brand-muted hover:text-brand-text transition-colors shadow-xs"
            title="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Model Stage */}
        <div className="relative w-full aspect-[4/3] max-h-[300px] bg-brand-bg border-b border-brand-border overflow-hidden flex items-center justify-center">
          {/* Studio shadow base */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-6 bg-black/10 blur-md rounded-full pointer-events-none" />

          {/* Spinner during load */}
          {isLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-brand-bg/85 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-full border-3 border-brand-border border-t-brand-red animate-spin" />
              <p className="mt-2 text-xs font-bold text-brand-red">
                جاري تجهيز المجسم... {loadProgress}%
              </p>
            </div>
          )}

          <model-viewer
            ref={viewerRef}
            src={dish.glb}
            poster={dish.poster}
            alt={dish.name}
            scale={dish.arScale || "1 1 1"}
            ar-scale="fixed"
            loading="eager"
            reveal="auto"
            camera-controls
            touch-action="pan-y"
            auto-rotate
            auto-rotate-delay="1000"
            rotation-per-second="25deg"
            shadow-intensity="1.2"
            shadow-softness="0.9"
            exposure="1.05"
            environment-image="neutral"
            interaction-prompt="none"
            ar
            ar-modes="webxr scene-viewer quick-look"
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <div slot="progress-bar" className="hidden" />
          </model-viewer>

          {/* AR Launch Button inside modal */}
          <button
            onClick={handleARClick}
            className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-xl bg-white hover:bg-brand-red hover:text-white border border-brand-red text-brand-red text-xs font-bold shadow-sm transition-all active:scale-95"
            title="اعرض الطبق على طاولتك بالواقع المعزز"
          >
            <View className="w-4 h-4" />
            <span>عرض في الواقع المعزز AR</span>
          </button>

          {/* Real world scale lock indicator */}
          <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 text-[10px] font-bold text-brand-muted bg-white/95 px-2 py-1 rounded-lg border border-brand-border shadow-xs">
            <Ruler className="w-3 h-3 text-brand-red" />
            <span>{dish.realDimensions || '1:1'}</span>
            <Lock className="w-2.5 h-2.5 text-brand-red" title="الحجم مقفل واقعياً" />
          </div>
        </div>

        {/* Dish Details */}
        <div className="p-4 overflow-y-auto space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {dish.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                    {dish.badge}
                  </span>
                )}
                <span className="text-xs text-brand-muted font-medium">
                  {dish.prepTime} • {dish.calories}
                </span>
              </div>
              <h4 className="font-extrabold text-base text-brand-text">
                {dish.name}
              </h4>
            </div>

            <div className="text-left shrink-0 bg-brand-bg px-3 py-1.5 rounded-xl border border-brand-border">
              <span className="block text-[10px] text-brand-muted font-bold">السعر</span>
              <div className="flex items-baseline gap-0.5">
                <span className="font-black text-lg text-brand-red">
                  {currentPrice.toLocaleString('fr-DZ')}
                </span>
                <span className="text-xs font-bold text-brand-muted">
                  {currency}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-brand-muted leading-relaxed">
            {dish.description}
          </p>

          {/* Size choices */}
          {dish.sizes && dish.sizes.length > 1 && (
            <div className="pt-2 border-t border-brand-borderLight">
              <span className="block text-xs font-bold text-brand-text mb-2">اختر الحجم:</span>
              <div className="grid grid-cols-2 gap-2">
                {dish.sizes.map((s) => {
                  const isSel = selectedSize.id === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s)}
                      className={`flex items-center justify-between p-2 min-h-[40px] rounded-xl text-xs font-bold border transition-all ${
                        isSel
                          ? 'border-brand-red bg-brand-redLight text-brand-red'
                          : 'border-brand-border bg-white text-brand-muted'
                      }`}
                    >
                      <span>{s.name}</span>
                      <span className="text-[11px] font-black">
                        {s.priceOffset > 0 ? `+${s.priceOffset} دج` : 'أساسي'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-brand-bg border-t border-brand-border flex items-center gap-2 safe-bottom">
          <button
            onClick={() => {
              onAddToCart(dish, selectedSize);
              onClose();
            }}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 min-h-[46px] rounded-xl font-black text-xs sm:text-sm text-white bg-brand-red hover:bg-brand-redDark shadow-sm active:scale-98 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>إضافة إلى السلة ({currentPrice} {currency})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
