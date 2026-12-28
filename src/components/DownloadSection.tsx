import type { MouseEvent } from 'react';
import type { SiteConfig } from '../utils/siteConfig';
import { AndroidIcon, AppleIcon, WindowsIcon } from './Icons';

interface DownloadSectionProps {
  config: SiteConfig;
  onDownload: (platform: 'windows' | 'android' | 'ios') => void;
}

function handleSpotlightMove(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function DownloadSection({ config, onDownload }: DownloadSectionProps) {
  return (
    <section id="download" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold text-amber-400">مركز التحميل الرسمي</span>
        <h2 className="mt-2 text-balance text-3xl font-black text-white sm:text-4xl">
          حمّل <span className="text-gold-gradient">ديناتي {config.version}</span> على جهازك الآن
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          اختر النظام المناسب لعملك وابدأ بتنظيم ديونك خلال دقائق.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* Windows Card */}
        <div
          onMouseMove={handleSpotlightMove}
          className="glass-card spotlight-card reveal flex flex-col justify-between rounded-3xl p-8"
        >
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <WindowsIcon className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
                سطح المكتب
              </span>
            </div>
            <h3 className="text-2xl font-black text-white">Windows</h3>
            <p className="mt-1 text-right font-mono text-xs text-amber-400" dir="ltr">
              Dinati-Setup-{config.version}.exe
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-amber-400" aria-hidden="true">•</span>
                <span>متوافق مع Windows 10 و Windows 11</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400" aria-hidden="true">•</span>
                <span>الحجم التقديري: ~48 MB</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400" aria-hidden="true">•</span>
                <span>دعم كامل للطباعة وملفات Excel/CSV</span>
              </li>
            </ul>
          </div>
          {config.windowsUrl ? (
            <a
              href={config.windowsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 block w-full rounded-2xl py-3.5 text-center text-sm font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              تحميل نسخة الويندوز (.exe)
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onDownload('windows')}
              className="btn-gold mt-8 w-full rounded-2xl py-3.5 text-sm font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              تحميل نسخة الويندوز (.exe)
            </button>
          )}
        </div>

        {/* Android Card */}
        <div
          onMouseMove={handleSpotlightMove}
          className="glass-card spotlight-card reveal reveal-delay-1 flex flex-col justify-between rounded-3xl p-8"
        >
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <AndroidIcon className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                الهواتف الذكية
              </span>
            </div>
            <h3 className="text-2xl font-black text-white">Android</h3>
            <p className="mt-1 text-right font-mono text-xs text-emerald-400" dir="ltr">
              Dinati-{config.version}.apk
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-emerald-400" aria-hidden="true">•</span>
                <span>Android 8.0 أو أحدث</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400" aria-hidden="true">•</span>
                <span>الحجم التقديري: ~18 MB</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400" aria-hidden="true">•</span>
                <span>مشاركة كشوفات الحساب عبر واتساب مباشرة</span>
              </li>
            </ul>
          </div>
          {config.androidUrl ? (
            <a
              href={config.androidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full rounded-2xl border border-emerald-500/50 bg-emerald-600 py-3.5 text-center text-sm font-black text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.5)] transition hover:-translate-y-0.5 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              تحميل نسخة الأندرويد (.apk)
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onDownload('android')}
              className="mt-8 w-full rounded-2xl border border-emerald-500/50 bg-emerald-600 py-3.5 text-sm font-black text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.5)] transition hover:-translate-y-0.5 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              تحميل نسخة الأندرويد (.apk)
            </button>
          )}
        </div>

        {/* iOS Card */}
        <div
          onMouseMove={handleSpotlightMove}
          className="glass-card spotlight-card reveal reveal-delay-2 flex flex-col justify-between rounded-3xl p-8"
        >
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white">
                <AppleIcon className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">
                PWA
              </span>
            </div>
            <h3 className="text-2xl font-black text-white">iOS (آيفون)</h3>
            <p className="mt-1 text-right font-mono text-xs text-slate-400" dir="ltr">
              Safari Web App
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-slate-400" aria-hidden="true">•</span>
                <span>افتح عبر متصفح Safari</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-slate-400" aria-hidden="true">•</span>
                <span>اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-slate-400" aria-hidden="true">•</span>
                <span>يعمل كتطبيق محلي بدون متجر</span>
              </li>
            </ul>
          </div>
          {config.iosInfo.startsWith('http://') || config.iosInfo.startsWith('https://') ? (
            <a
              href={config.iosInfo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full rounded-2xl border border-white/15 bg-white/10 py-3.5 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              فتح تطبيق iOS (Safari)
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onDownload('ios')}
              className="mt-8 w-full rounded-2xl border border-white/15 bg-white/10 py-3.5 text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              طريقة التثبيت على iOS
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
