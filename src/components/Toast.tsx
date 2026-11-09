import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onViewCart: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onViewCart }) => {
  if (!message) return null;

  return (
    <aside
      aria-label="Notifications"
      className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <div className="bg-[#222222] text-white px-4 py-3 rounded-[6px] shadow-lg flex items-center gap-3 text-sm">
        <span className="w-5 h-5 rounded-full bg-[#1E4D2B] flex items-center justify-center shrink-0">
          <Check className="w-3.5 h-3.5 text-white stroke-[2.5]" />
        </span>
        <span className="font-medium text-xs sm:text-sm">{message}</span>
        <button
          onClick={onViewCart}
          className="ml-2 text-xs font-semibold text-emerald-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          View Cart
        </button>
      </div>
    </aside>
  );
};
