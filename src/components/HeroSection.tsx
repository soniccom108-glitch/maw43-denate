import type { SiteConfig } from '../utils/siteConfig';
import { AndroidIcon, AppleIcon, ShieldCheckIcon, WindowsIcon } from './Icons';

interface HeroSectionProps {
  config: SiteConfig;
  onDownload: (platform: 'windows' | 'android' | 'ios') => void;
}

export function HeroSection({ config, onDownload }: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        {/* Text Column */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-center text-xs font-bold leading-relaxed text-amber-300 backdrop-blur sm:text-right">
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
            <span>
              الإصدار الرسمي <bdi dir="ltr">{config.version}</bdi> — متاح الآن لنظامي{' '}
              <bdi dir="ltr">Windows</bdi> و <bdi dir="ltr">Android</bdi>
            </span>
          </div>

          <h1 className="text-balance text-4xl font-black leading-[1.2] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-gold-gradient">ديناتي</span>
            <span className="block text-white">دفتر الديون الذكي</span>
            <span className="mt-1 block text-2xl font-extrabold text-slate-300 sm:text-3xl">
              لأصحاب المتاجر والأعمال
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            أدِر ديون عملائك ودفعاتهم بدقة متناهية وسرعة فائقة. يعمل التطبيق{' '}
            <span className="font-bold text-amber-300">محلياً على جهازك بالكامل 100%</span> بدون اعتماد
            على الإنترنت أو السحابة، مع دعم متعدد العملات (
            <span className="font-mono text-amber-200" dir="ltr">
              SYP, USD, TRY
            </span>
            ) وتصدير كشوفات الحساب بضغطة زر.
          </p>

          {/* Download Buttons (single Windows + single Android, fixing duplicate in original HTML) */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {config.windowsUrl ? (
              <a
                href={config.windowsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold group flex items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <WindowsIcon className="h-6 w-6 shrink-0" />
                <span>
                  <span className="block text-sm font-black leading-none">تحميل للويندوز</span>
                  <span className="mt-1 block text-right font-mono text-[10px] font-bold opacity-80" dir="ltr">
                    Dinati-Setup-{config.version}.exe
                  </span>
                </span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onDownload('windows')}
                className="btn-gold group flex items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <WindowsIcon className="h-6 w-6 shrink-0" />
                <span>
                  <span className="block text-sm font-black leading-none">تحميل للويندوز</span>
                  <span className="mt-1 block text-right font-mono text-[10px] font-bold opacity-80" dir="ltr">
                    Dinati-Setup-{config.version}.exe
                  </span>
                </span>
              </button>
            )}

            {config.androidUrl ? (
              <a
                href={config.androidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-right text-emerald-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_12px_30px_-10px_rgba(16,185,129,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <AndroidIcon className="h-6 w-6 shrink-0" />
                <span>
                  <span className="block text-sm font-black leading-none text-white">تحميل للأندرويد</span>
                  <span className="mt-1 block text-right font-mono text-[10px] font-bold text-emerald-300" dir="ltr">
                    Dinati-{config.version}.apk
                  </span>
                </span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onDownload('android')}
                className="group flex items-center justify-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-right text-emerald-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_12px_30px_-10px_rgba(16,185,129,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <AndroidIcon className="h-6 w-6 shrink-0" />
                <span>
                  <span className="block text-sm font-black leading-none text-white">تحميل للأندرويد</span>
                  <span className="mt-1 block text-right font-mono text-[10px] font-bold text-emerald-300" dir="ltr">
                    Dinati-{config.version}.apk
                  </span>
                </span>
              </button>
            )}
          </div>

          {/* iOS Secondary Trigger */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => onDownload('ios')}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-semibold text-slate-200 transition hover:border-amber-500/40 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <AppleIcon className="h-4 w-4" />
              <span>متوفر أيضاً لـ iOS (Safari PWA)</span>
            </button>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>بياناتك مشفّرة ومحفوظة محلياً</span>
            </span>
          </div>
        </div>

        {/* 3D App Mockup Column */}
        <div className="hero-mockup-wrap lg:col-span-6">
          <div className="hero-mockup relative rounded-3xl border border-amber-500/25 bg-[#0b0f17] p-4 sm:p-5">
            <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-amber-400/20 via-transparent to-emerald-500/10" />

            {/* Window Bar */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-bold text-amber-300">
                <span>ديناتي {config.version}</span>
                <span className="text-slate-600" aria-hidden="true">•</span>
                <span className="text-emerald-400">متجر مملكة الغذاء</span>
              </div>
              <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-amber-400" dir="ltr">
                USD / SYP
              </span>
            </div>

            {/* KPIs Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-800 bg-[#121826] p-3">
                <p className="text-[10px] text-slate-400">إجمالي الديون</p>
                <p className="mt-1 text-right text-sm font-black tabular-nums text-rose-400 sm:text-base" dir="ltr">
                  4,850,000
                </p>
                <span className="block text-right text-[9px] text-slate-500">SYP</span>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#121826] p-3">
                <p className="text-[10px] text-slate-400">إجمالي الدفعات</p>
                <p className="mt-1 text-right text-sm font-black tabular-nums text-emerald-400 sm:text-base" dir="ltr">
                  2,150,000
                </p>
                <span className="block text-right text-[9px] text-slate-500">SYP</span>
              </div>
              <div className="rounded-2xl border border-amber-500/40 bg-[#121826] p-3">
                <p className="text-[10px] text-amber-300">الصافي المتبقي</p>
                <p className="mt-1 text-right text-sm font-black tabular-nums text-amber-400 sm:text-base" dir="ltr">
                  2,700,000
                </p>
                <span className="block text-right text-[9px] text-amber-500/70">SYP</span>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#121826] p-3">
                <p className="text-[10px] text-slate-400">عدد العملاء</p>
                <p className="mt-1 text-right text-sm font-black tabular-nums text-white sm:text-base">148</p>
                <span className="block text-right text-[9px] text-emerald-400">نشطين</span>
              </div>
            </div>

            {/* Action Chips inside Mockup (Static visual preview) */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg bg-amber-500 px-3 py-1.5 text-[10px] font-black text-obsidian">
                + إضافة عميل جديد
              </span>
              <span className="rounded-lg bg-rose-600/90 px-3 py-1.5 text-[10px] font-bold text-white">
                + تسجيل دين
              </span>
              <span className="rounded-lg bg-emerald-600/90 px-3 py-1.5 text-[10px] font-bold text-white">
                + تسجيل دفعة
              </span>
            </div>

            {/* Recent Transactions */}
            <div className="mt-4 rounded-2xl border border-slate-800 bg-[#0d121d] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold text-white">أحدث الحركات</span>
                <span className="text-[10px] text-slate-500">تحديث لحظي محلياً</span>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/70 px-3 py-2">
                  <div className="min-w-0 truncate">
                    <span className="font-bold text-white">أبو محمد الحلبي</span>
                    <span className="text-slate-400"> • زيت نباتي + سكر 10كغ</span>
                  </div>
                  <span className="shrink-0 font-extrabold tabular-nums text-rose-400" dir="ltr">
                    +320,000 SYP
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/70 px-3 py-2">
                  <div className="min-w-0 truncate">
                    <span className="font-bold text-white">متجر النور</span>
                    <span className="text-slate-400"> • دفعة نقدية</span>
                  </div>
                  <span className="shrink-0 font-extrabold tabular-nums text-emerald-400" dir="ltr">
                    -500,000 SYP
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/70 px-3 py-2">
                  <div className="min-w-0 truncate">
                    <span className="font-bold text-white">سامر العبدالله</span>
                    <span className="text-slate-400"> • مستلزمات غذائية</span>
                  </div>
                  <span className="shrink-0 font-extrabold tabular-nums text-rose-400" dir="ltr">
                    +145,000 SYP
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Offline Badge */}
            <div className="animate-float-slow absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl border border-emerald-500/40 bg-slate-900/95 px-3.5 py-2 text-xs font-bold text-emerald-300 shadow-2xl backdrop-blur sm:flex">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>يعمل بدون إنترنت 100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
