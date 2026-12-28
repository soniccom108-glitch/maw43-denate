import { SHOWCASE_TABS, type ShowcaseTabId } from '../data/dinatiData';
import { BookLogoIcon, ExpandIcon } from './Icons';
import { ShowcaseScreenView } from './ShowcaseScreens';

interface ShowcaseSectionProps {
  version: string;
  activeTab: ShowcaseTabId;
  deviceMode: 'desktop' | 'mobile';
  onTabChange: (tab: ShowcaseTabId) => void;
  onDeviceModeChange: (mode: 'desktop' | 'mobile') => void;
  onOpenLightbox: () => void;
  onActionFeedback: (msg: string) => void;
}

export function ShowcaseSection({
  version,
  activeTab,
  deviceMode,
  onTabChange,
  onDeviceModeChange,
  onOpenLightbox,
  onActionFeedback,
}: ShowcaseSectionProps) {
  const isMobile = deviceMode === 'mobile';

  return (
    <section id="showcase" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold text-amber-400">معاينة حية للواجهة</span>
        <h2 className="mt-2 text-balance text-3xl font-black text-white sm:text-4xl">
          استكشف شاشات تطبيق <span className="text-gold-gradient">ديناتي {version}</span>
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          بدّل بين الأقسام وشاهد التصميم الفعلي للتطبيق بوضعَي سطح المكتب والجوال.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-2.5 backdrop-blur-xl">
        {/* Screen Tabs */}
        <div role="tablist" aria-label="شاشات معاينة التطبيق" className="flex flex-wrap gap-1.5">
          {SHOWCASE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={
                  active
                    ? 'whitespace-nowrap shrink-0 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-obsidian transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300'
                    : 'whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-slate-300 transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Device Toggle + Lightbox */}
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-white/10 bg-obsidian p-1 text-xs">
            <button
              type="button"
              aria-pressed={!isMobile}
              onClick={() => onDeviceModeChange('desktop')}
              className={
                !isMobile
                  ? 'whitespace-nowrap shrink-0 rounded-lg bg-slate-800 px-3 py-1 font-bold text-amber-300 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
                  : 'whitespace-nowrap shrink-0 rounded-lg px-3 py-1 font-bold text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
              }
            >
              كمبيوتر
            </button>
            <button
              type="button"
              aria-pressed={isMobile}
              onClick={() => onDeviceModeChange('mobile')}
              className={
                isMobile
                  ? 'whitespace-nowrap shrink-0 rounded-lg bg-slate-800 px-3 py-1 font-bold text-amber-300 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
                  : 'whitespace-nowrap shrink-0 rounded-lg px-3 py-1 font-bold text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
              }
            >
              جوال
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenLightbox}
            className="flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ExpandIcon className="h-4 w-4" />
            <span>تكبير</span>
          </button>
        </div>
      </div>

      {/* Device Frame */}
      <div className="reveal mt-8 flex justify-center">
        <div
          data-testid="showcase-device-frame"
          data-device-mode={deviceMode}
          className={`w-full rounded-[28px] border border-amber-500/25 bg-[#0b0f17] p-4 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 sm:p-6 ${
            isMobile ? 'max-w-sm' : 'max-w-5xl'
          }`}
        >
          {/* Frame Header */}
          <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-obsidian">
                <BookLogoIcon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold leading-none text-white">ديناتي</div>
                <div className="text-[10px] text-amber-400">دفتر الديون الذكي {version}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <span className="hidden rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-slate-400 sm:inline">
                الحساب: <strong className="text-emerald-400">مملكة الغذاء</strong>
              </span>
              <span className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-bold text-amber-400">
                SYP
              </span>
            </div>
          </div>

          {/* Dynamic Screen Content */}
          <div className="min-h-[300px]">
            <ShowcaseScreenView tab={activeTab} onActionFeedback={onActionFeedback} />
          </div>
        </div>
      </div>
    </section>
  );
}
