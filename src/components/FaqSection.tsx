import { useState } from 'react';
import { FAQ_ITEMS } from '../data/dinatiData';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal text-center">
        <span className="text-xs font-extrabold text-amber-400">الأسئلة الشائعة</span>
        <h2 className="mt-2 text-balance text-3xl font-black text-white sm:text-4xl">
          إجابات سريعة على <span className="text-gold-gradient">أهم تساؤلاتك</span>
        </h2>
      </div>

      <div className="reveal mt-10 space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openIds.has(item.id);
          const panelId = `${item.id}-panel`;
          return (
            <div key={item.id} className="glass-surface overflow-hidden rounded-2xl">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 p-5 text-right text-sm font-extrabold text-white transition hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl leading-none text-amber-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div
                  id={panelId}
                  className="border-t border-white/5 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-400"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
