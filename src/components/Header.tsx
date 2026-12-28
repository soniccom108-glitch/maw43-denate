import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/dinatiData';
import { BookLogoIcon, DownloadIcon } from './Icons';

interface HeaderProps {
  version: string;
  onLogoTap: () => void;
}

export function Header({ version, onLogoTap }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-obsidian/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo (Tap 10 times within 3s to open Secret Admin Panel) */}
        <button
          type="button"
          onClick={onLogoTap}
          data-testid="dinati-logo-trigger"
          aria-label={`ديناتي ${version} — دفتر الديون الذكي`}
          className="group flex shrink-0 cursor-pointer select-none items-center gap-3 rounded-2xl text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-600 text-obsidian shadow-[0_0_25px_rgba(245,158,11,0.45)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95 sm:h-11 sm:w-11">
            <BookLogoIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <span className="flex flex-col">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-lg font-black tracking-tight text-white sm:text-xl">ديناتي</span>
              <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-extrabold text-amber-300">
                {version}
              </span>
            </span>
            <span className="text-[11px] font-semibold text-slate-400">دفتر الديون الذكي</span>
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 text-sm font-bold text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:text-amber-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#download"
            className="btn-gold flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-4 py-2.5 text-xs font-black sm:px-5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>حمّل الآن</span>
            <DownloadIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-amber-500/40 hover:text-amber-300 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="border-t border-white/5 bg-obsidian/95 px-4 py-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-amber-500/10 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
