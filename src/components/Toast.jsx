import React, { useEffect } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  const isLoading = message && message.includes('جاري');

  useEffect(() => {
    if (!message) return;
    const duration = isLoading ? 4000 : 3000;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, onClose, isLoading]);

  if (!message) return null;

  return (
    <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-auto max-w-sm px-3 pointer-events-none animate-in fade-in slide-in-from-top-3 duration-200">
      <div className="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-brand-red/30 text-brand-text shadow-lg shadow-black/5">
        {isLoading ? (
          <Loader2 className="w-4 h-4 text-brand-red animate-spin shrink-0" strokeWidth={1.75} />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={1.75} />
        )}

        <p className="text-xs font-bold whitespace-nowrap text-brand-text">
          {message}
        </p>

        <button
          onClick={onClose}
          className="text-brand-muted hover:text-brand-text p-0.5 ml-1 transition-colors"
          title="إغلاق"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
