import { BookLogoIcon } from './Icons';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-obsidian/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-obsidian">
            <BookLogoIcon className="h-5 w-5" />
          </div>
          <span className="text-sm font-black text-white">ديناتي (Dinati)</span>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 ديناتي (Dinati) — جميع البيانات محفوظة محلياً على جهازك
        </p>

        <div className="flex gap-4 text-xs font-semibold text-slate-400">
          <a href="#features" className="transition-colors hover:text-amber-300">
            المزايا
          </a>
          <a href="#download" className="transition-colors hover:text-amber-300">
            التحميل
          </a>
          <a href="#pricing" className="transition-colors hover:text-amber-300">
            الباقات
          </a>
        </div>
      </div>
    </footer>
  );
}
