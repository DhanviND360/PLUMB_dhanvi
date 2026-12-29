import React from 'react';
import { X } from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = usePlumb();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const toneClasses =
          toast.tone === 'healthy'
            ? 'bg-[#09090B] text-[#F5F5F7] border-white/10'
            : toast.tone === 'watch'
            ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]'
            : toast.tone === 'bleeding'
            ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
            : 'bg-white border-black/[0.08] text-[#0A0A0B]';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border shadow-[0_8px_24px_rgba(0,0,0,0.1)] text-[13px] font-medium lp-fade-in ${toneClasses}`}
          >
            <span className="flex items-center gap-2">
              {toast.tone === 'healthy' && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{toast.message}</span>
            </span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="opacity-60 hover:opacity-100 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
