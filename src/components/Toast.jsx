import React, { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-black/90 border border-luxury-gold/60 text-luxury-text shadow-gold-sm backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-luxury-gold shrink-0" />
          <p className="text-xs font-semibold leading-relaxed">
            {message}
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-luxury-textMuted hover:text-luxury-text p-1"
          title="إغلاق التنبيه"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
