import React, { useEffect, useRef } from 'react';

/**
 * HiddenARLauncher
 * Mounts an on-demand, temporary <model-viewer> element strictly when AR is triggered.
 * Once AR is activated or exited, it is completely unmounted from the DOM
 * to prevent iOS Safari memory bloat and layout shifts.
 */
export default function HiddenARLauncher({
  dish,
  onSessionStarted,
  onError,
  onExit
}) {
  const viewerRef = useRef(null);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !dish) return;

    let hasActivated = false;

    const triggerActivation = () => {
      if (hasActivated) return;
      hasActivated = true;

      try {
        if (typeof viewer.activateAR === 'function') {
          viewer.activateAR();
        } else {
          onError?.('المتصفح أو الجهاز لا يدعم ميزة الواقع المعزز.');
        }
      } catch (err) {
        console.error('[AR] activateAR error:', err);
        onError?.('تعذر تفعيل كاميرا الواقع المعزز.');
      }
    };

    const handleLoad = () => {
      // Model .glb is loaded, trigger AR
      triggerActivation();
    };

    const handleError = (e) => {
      console.error('[AR] Model load error:', e);
      onError?.('تعذر تحميل مجسم الطبق ثلاثي الأبعاد.');
    };

    const handleArStatus = (event) => {
      const status = event.detail?.status;
      if (status === 'session-started') {
        onSessionStarted?.();
      } else if (status === 'failed') {
        onError?.('فشل تشغيل وضع الواقع المعزز على هذا الجهاز.');
      } else if (status === 'not-presenting' && hasActivated) {
        onExit?.();
      }
    };

    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);
    viewer.addEventListener('ar-status', handleArStatus);

    // If model was cached and is already loaded
    if (viewer.loaded) {
      triggerActivation();
    }

    return () => {
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
      viewer.removeEventListener('ar-status', handleArStatus);
    };
  }, [dish, onSessionStarted, onError, onExit]);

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
