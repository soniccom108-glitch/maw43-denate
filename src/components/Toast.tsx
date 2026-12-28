interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-5 left-4 right-4 z-50 flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-slate-900/95 px-5 py-3.5 text-sm font-bold text-amber-200 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400"
      >
        ✓
      </span>
      <span className="leading-relaxed" dir="auto">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="إغلاق الإشعار"
        className="mr-auto shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        ✕
      </button>
    </div>
  );
}
