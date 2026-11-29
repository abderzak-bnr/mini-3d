import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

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
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none animate-in fade-in slide-in-from-top-3 duration-200">
      <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white border border-brand-red text-brand-text shadow-lg">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
          <p className="text-xs font-bold leading-relaxed">
            {message}
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-brand-muted hover:text-brand-text p-1"
          title="إغلاق"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
