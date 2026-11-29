import React, { useEffect, useRef } from 'react';

/**
 * HiddenARLauncher
 * Strict one-shot AR launcher for iOS Quick Look & Android Scene Viewer.
 * Guarantees activateAR() is ONLY called ONCE per user tap.
 * Immediately notifies parent to unmount the <model-viewer> so it NEVER
 * re-triggers when returning to Safari/Chrome on iOS.
 */
export default function HiddenARLauncher({
  dish,
  onLaunched,
  onError
}) {
  const viewerRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !dish) return;

    // Reset guard on mount/dish
    hasTriggeredRef.current = false;

    const triggerActivation = () => {
      // STRICT ONE-SHOT GUARD: activateAR() can ONLY EVER be called once!
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;

      try {
        if (typeof viewer.activateAR === 'function') {
          viewer.activateAR();
          // Immediately unmount to prevent re-launch loops on iOS return
          setTimeout(() => {
            onLaunched?.();
          }, 40);
        } else {
          onError?.('المتصفح أو الجهاز لا يدعم ميزة الواقع المعزز.');
        }
      } catch (err) {
        console.error('[AR] activateAR error:', err);
        onError?.('تعذر تفعيل كاميرا الواقع المعزز.');
      }
    };

    const handleLoad = () => {
      triggerActivation();
    };

    const handleError = (e) => {
      console.error('[AR] Model load error:', e);
      onError?.('تعذر تحميل مجسم الطبق ثلاثي الأبعاد.');
    };

    const handleArStatus = (event) => {
      const status = event.detail?.status;
      if (status === 'session-started') {
        // Double-check: ensure unmounted
        onLaunched?.();
      } else if (status === 'failed') {
        onError?.('فشل تشغيل وضع الواقع المعزز على هذا الجهاز.');
      }
    };

    const handleWindowBlur = () => {
      // Window blurred as iOS launches native Quick Look viewer
      if (hasTriggeredRef.current) {
        onLaunched?.();
      }
    };

    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);
    viewer.addEventListener('ar-status', handleArStatus);
    window.addEventListener('blur', handleWindowBlur);

    // If model is already cached/loaded
    if (viewer.loaded) {
      triggerActivation();
    }

    return () => {
      hasTriggeredRef.current = true; // Block any further activation
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
      viewer.removeEventListener('ar-status', handleArStatus);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [dish, onLaunched, onError]);

  if (!dish) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: '-9999px',
        left: '-9999px',
        width: '1px',
        height: '1px',
        opacity: 0,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <model-viewer
        ref={viewerRef}
        src={dish.glb}
        scale={dish.arScale || '1 1 1'}
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-scale="fixed"
        loading="eager"
        reveal="auto"
      />
    </div>
  );
}
