import React, { useState, useEffect, useRef } from 'react';
import { 
  Rotate3d, 
  ChevronRight, 
  ChevronLeft, 
  View, 
  Sparkles,
  ArrowRight,
  Lock,
  Ruler
} from 'lucide-react';

export default function ModelStage({ 
  item, 
  onNext, 
  onPrev, 
  canNavigate,
  onShowToast,
  onBackToMenu
}) {
  const viewerRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Reset states when item changes
  useEffect(() => {
    setIsLoading(true);
    setLoadProgress(15);
  }, [item.id]);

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

    const handleError = (error) => {
      console.warn("Model viewer load notice:", error);
      setIsLoading(false);
    };

    viewer.addEventListener('progress', handleProgress);
    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);

    return () => {
      viewer.removeEventListener('progress', handleProgress);
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
    };
  }, [item.glb]);

  const handleUserTouch = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleARClick = () => {
    const viewer = viewerRef.current;
    if (viewer) {
      try {
        if (typeof viewer.activateAR === 'function') {
          viewer.activateAR();
        } else {
          onShowToast('ميزة الواقع المعزز (AR) متاحة عبر متصفح الهاتف (Android / iOS).');
        }
      } catch (err) {
        onShowToast('تنبيه AR: يرجى فتح الموقع من متصفح هاتف ذكي يدعم ARCore أو QuickLook.');
      }
    } else {
      onShowToast('جاري تحضير عرض الواقع المعزز...');
    }
  };

  return (
    <div className="relative w-full px-4 pt-2 pb-2 select-none">
      {/* Top Controls Bar above stage */}
      <div className="flex items-center justify-between mb-2 px-1">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-xl bg-luxury-card border border-luxury-border hover:border-luxury-gold text-luxury-gold hover:text-luxury-goldLight transition-all active:scale-95 shadow-sm text-xs font-bold"
          title="الرجوع إلى القائمة الكاملة"
        >
          <ArrowRight className="w-4 h-4" />
          <span>رجوع إلى القائمة</span>
        </button>

        {/* Real-world scale indicator */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-luxury-textMuted bg-luxury-card/90 border border-luxury-border px-2.5 py-1 rounded-xl">
          <Ruler className="w-3.5 h-3.5 text-luxury-gold" />
          <span>أبعاد حقيقية:</span>
          <span className="text-luxury-gold font-bold">{item.realDimensions || '1:1'}</span>
          <Lock className="w-3 h-3 text-luxury-goldLight ml-0.5" title="الحجم مقفل في الواقع المعزز (ar-scale=fixed)" />
        </div>
      </div>

      {/* 3D Stage Container - Fixed Aspect Ratio without layout shifts */}
      <div 
        className="relative w-full aspect-[4/3] max-h-[380px] rounded-3xl bg-gradient-to-b from-luxury-card via-luxury-cardMuted to-luxury-bg border border-luxury-border/90 shadow-luxury-card overflow-hidden flex items-center justify-center"
        onPointerDown={handleUserTouch}
        onTouchStart={handleUserTouch}
      >
        {/* Studio Lighting Background Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.12),transparent_65%)]" />
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/80 blur-xl rounded-full pointer-events-none" />

        {/* Loading Indicator & Progress Bar */}
        {isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-luxury-bg/75 backdrop-blur-sm transition-opacity duration-300">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-luxury-gold/20 animate-ping" />
              <div className="w-12 h-12 rounded-full border-2 border-luxury-gold border-t-transparent animate-spin" />
              <Sparkles className="w-5 h-5 text-luxury-gold" />
            </div>
            <p className="mt-3 text-xs font-semibold text-luxury-gold tracking-wider">
              جاري تجهيز الطبق ثلاثي الأبعاد... {loadProgress}%
            </p>
            <div className="w-40 h-1 bg-luxury-border rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-luxury-gold to-luxury-goldLight transition-all duration-300"
                style={{ width: `${Math.max(loadProgress, 20)}%` }}
              />
            </div>
          </div>
        )}

        {/* 
          Google Model Viewer Web Component:
          - ar-scale="fixed": LOCKS real-world size in AR camera (no pinch resize)
          - scale={item.arScale}: Normalizes model to true physical meters on tabletop
          - camera-controls: Keeps smooth 360° rotation in 3D stage
        */}
        <model-viewer
          ref={viewerRef}
          src={item.glb}
          poster={item.poster}
          alt={item.name}
          scale={item.arScale || "1 1 1"}
          ar-scale="fixed"
          loading="eager"
          reveal="auto"
          camera-controls
          touch-action="pan-y"
          auto-rotate
          auto-rotate-delay="800"
          rotation-per-second="26deg"
          shadow-intensity="1.6"
          shadow-softness="0.85"
          exposure="1.08"
          environment-image="neutral"
          interaction-prompt="none"
          ar
          ar-modes="webxr scene-viewer quick-look"
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <div slot="progress-bar" className="hidden" />
        </model-viewer>

        {/* Floating Hint: "اسحب للتدوير 360°" - Disappears after first touch */}
        {!hasInteracted && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none transition-all duration-500 animate-bounce">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-luxury-gold/50 shadow-gold-sm">
              <Rotate3d className="w-4 h-4 text-luxury-gold animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-[11px] font-bold text-luxury-goldLight">
                اسحب للتدوير 360°
              </span>
            </div>
          </div>
        )}

        {/* Floating AR Button: "اعرضها على طاولتك AR" (Fixed Scale) */}
        <button
          onClick={handleARClick}
          aria-label="اعرض الطبق بحجمه الحقيقي على طاولتك بالواقع المعزز AR"
          className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2 px-3 py-2 min-h-[48px] rounded-2xl bg-black/80 hover:bg-black/95 active:scale-95 backdrop-blur-md border border-luxury-gold text-luxury-gold shadow-gold-sm transition-all duration-200"
          title="معاينة فورية بحجم حقيقي ثابت على طاولتك"
        >
          <View className="w-4 h-4 text-luxury-gold animate-pulse" />
          <span className="text-xs font-bold whitespace-nowrap">
            اعرضها على طاولتك AR
          </span>
          <span className="text-[10px] bg-luxury-gold/20 text-luxury-goldLight px-1.5 py-0.5 rounded-md font-mono">
            1:1
          </span>
        </button>

        {/* Category Dish Navigation Arrows (Right & Left) */}
        {canNavigate && (
          <>
            {/* Previous Dish Arrow */}
            <button
              onClick={onPrev}
              aria-label="الطبق السابق"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-black/60 hover:bg-luxury-gold/20 active:scale-90 backdrop-blur-md border border-luxury-border hover:border-luxury-gold text-luxury-text hover:text-luxury-gold transition-all shadow-lg"
              title="الطبق السابق"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Next Dish Arrow */}
            <button
              onClick={onNext}
              aria-label="الطبق التالي"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-black/60 hover:bg-luxury-gold/20 active:scale-90 backdrop-blur-md border border-luxury-border hover:border-luxury-gold text-luxury-text hover:text-luxury-gold transition-all shadow-lg"
              title="الطبق التالي"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Real-world scale AR lock badge */}
        <div className="absolute bottom-3 right-3 z-10 pointer-events-none flex items-center gap-1.5 text-[10px] text-luxury-textMuted bg-luxury-bg/80 px-2.5 py-1 rounded-lg border border-luxury-border/60">
          <Lock className="w-3 h-3 text-luxury-gold" />
          <span>الحجم مقفل واقعياً في AR</span>
        </div>
      </div>
    </div>
  );
}
