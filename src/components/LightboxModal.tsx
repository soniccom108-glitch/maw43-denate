import { useEffect } from 'react';
import { SHOWCASE_TABS, type ShowcaseTabId } from '../data/dinatiData';
import { ShowcaseScreenView } from './ShowcaseScreens';

interface LightboxModalProps {
  isOpen: boolean;
  tab: ShowcaseTabId;
  onClose: () => void;
  onActionFeedback: (msg: string) => void;
}

export function LightboxModal({ isOpen, tab, onClose, onActionFeedback }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeMeta = SHOWCASE_TABS.find((t) => t.id === tab) ?? SHOWCASE_TABS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
    >
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-amber-500/40 bg-[#0b0f17] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق المعاينة المكبّرة"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-slate-300 transition hover:border-amber-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          ✕
        </button>
        <h4 id="lightbox-title" className="mb-4 pl-10 text-lg font-black text-amber-300">
          {activeMeta.title}
        </h4>
        <ShowcaseScreenView tab={tab} onActionFeedback={onActionFeedback} />
      </div>
    </div>
  );
}
