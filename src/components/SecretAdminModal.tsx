import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  DEFAULT_SITE_CONFIG,
  normalizeSiteConfig,
  parseSiteConfigJson,
  verifyAdminPasscode,
  type SiteConfig,
} from '../utils/siteConfig';

interface SecretAdminModalProps {
  isOpen: boolean;
  config: SiteConfig;
  onClose: () => void;
  onSaveConfig: (next: SiteConfig) => void;
  onToast: (message: string) => void;
}

export function SecretAdminModal({
  isOpen,
  config,
  onClose,
  onSaveConfig,
  onToast,
}: SecretAdminModalProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);

  const [draft, setDraft] = useState<SiteConfig>(config);

  useEffect(() => {
    if (isOpen) {
      setAuthenticated(false);
      setPassword('');
      setAuthError(false);
      setDraft(config);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleAuthSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (verifyAdminPasscode(password)) {
      setAuthError(false);
      setDraft(config);
      setAuthenticated(true);
    } else {
      setAuthError(true);
    }
  }

  function handleSaveSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalized = normalizeSiteConfig(draft);
    onSaveConfig(normalized);
    onClose();
    onToast('تم حفظ الإعدادات وتحديث الموقع فوراً بنجاح!');
  }

  function handleReset() {
    const defaults = { ...DEFAULT_SITE_CONFIG };
    setDraft(defaults);
    onSaveConfig(defaults);
    onToast('تمت استعادة الإعدادات الافتراضية.');
  }

  function handleLogout() {
    onClose();
    onToast('تم تسجيل الخروج من لوحة الإدارة.');
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dinati-site-config.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onToast('تم تصدير ملف إعدادات الموقع (JSON).');
  }

  function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = parseSiteConfigJson(content);
      if (result.ok) {
        setDraft(result.config);
        onSaveConfig(result.config);
        onToast('تم استيراد الإعدادات وتحديث الموقع!');
      } else {
        onToast('ملف الإعدادات غير صالح.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="secret-admin-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xl"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-amber-500/40 bg-[#0b0f17] p-6 shadow-[0_0_60px_-15px_rgba(245,158,11,0.35)] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق لوحة الإدارة"
          className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-slate-300 transition hover:border-amber-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-6 flex items-center gap-3 pl-10">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-obsidian shadow-lg">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <div>
            <h3 id="secret-admin-title" className="text-xl font-black text-amber-300">
              لوحة إدارة الموقع السرية
            </h3>
            <p className="text-xs text-slate-400">
              تحكم في روابط التحميل ورقم الواتساب والإصدار والإعلان فوراً
            </p>
          </div>
        </div>

        {/* Step 1: Auth Form */}
        {!authenticated ? (
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-password-input" className="mb-1.5 block text-xs font-bold text-slate-300">
                كلمة سر الإدارة
              </label>
              <input
                id="admin-password-input"
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (authError) setAuthError(false);
                }}
                placeholder="أدخل كلمة السر..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
              {authError && (
                <p role="alert" className="mt-2 text-xs font-bold text-rose-400">
                  كلمة السر غير صحيحة، يرجى المحاولة مرة أخرى.
                </p>
              )}
            </div>
            <button type="submit" className="btn-gold w-full rounded-xl py-3 text-sm font-black">
              دخول إلى لوحة التحكم
            </button>
          </form>
        ) : (
          /* Step 2: Admin Dashboard */
          <div className="space-y-5">
            <form onSubmit={handleSaveSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cfg-support-phone" className="mb-1.5 block text-xs font-bold text-slate-300">
                    رقم الواتساب للدعم (بدون +)
                  </label>
                  <input
                    id="cfg-support-phone"
                    type="text"
                    value={draft.supportPhone}
                    onChange={(e) => setDraft({ ...draft, supportPhone: e.target.value })}
                    placeholder="963900000000"
                    dir="ltr"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-right font-mono text-sm text-emerald-300 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-version" className="mb-1.5 block text-xs font-bold text-slate-300">
                    رقم الإصدار
                  </label>
                  <input
                    id="cfg-version"
                    type="text"
                    value={draft.version}
                    onChange={(e) => setDraft({ ...draft, version: e.target.value })}
                    placeholder="v1.2"
                    dir="ltr"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-right font-mono text-sm text-amber-300 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cfg-windows-url" className="mb-1.5 block text-xs font-bold text-slate-300">
                  رابط تحميل Windows (.exe)
                </label>
                <input
                  id="cfg-windows-url"
                  type="url"
                  value={draft.windowsUrl}
                  onChange={(e) => setDraft({ ...draft, windowsUrl: e.target.value })}
                  placeholder="https://example.com/Dinati-Setup-v1.2.exe"
                  dir="ltr"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-right font-mono text-xs text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cfg-android-url" className="mb-1.5 block text-xs font-bold text-slate-300">
                  رابط تحميل Android (.apk)
                </label>
                <input
                  id="cfg-android-url"
                  type="url"
                  value={draft.androidUrl}
                  onChange={(e) => setDraft({ ...draft, androidUrl: e.target.value })}
                  placeholder="https://example.com/Dinati-v1.2.apk"
                  dir="ltr"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-right font-mono text-xs text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cfg-ios-info" className="mb-1.5 block text-xs font-bold text-slate-300">
                  رابط أو إرشادات iOS (Safari PWA)
                </label>
                <input
                  id="cfg-ios-info"
                  type="text"
                  value={draft.iosInfo}
                  onChange={(e) => setDraft({ ...draft, iosInfo: e.target.value })}
                  placeholder="رابط التطبيق أو نص إرشادات التثبيت..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cfg-announcement" className="mb-1.5 block text-xs font-bold text-slate-300">
                  رسالة / إعلان علوي اختياري (اتركه فارغاً لإخفائه)
                </label>
                <input
                  id="cfg-announcement"
                  type="text"
                  value={draft.announcement}
                  onChange={(e) => setDraft({ ...draft, announcement: e.target.value })}
                  placeholder="مثال: تحديث جديد v1.2 متاح الآن مع خصم 20% على الباقة السنوية!"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs text-amber-200 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-gold w-full rounded-xl py-3 text-sm font-black">
                حفظ وتحديث الموقع فوراً
              </button>
            </form>

            {/* Export / Import & Actions */}
            <div className="border-t border-white/10 pt-4">
              <p className="mb-3 text-xs font-bold text-slate-400">إدارة إعدادات الموقع (JSON)</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  تصدير الإعدادات (JSON)
                </button>
                <label className="cursor-pointer rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs font-bold text-sky-300 transition hover:bg-sky-500/20">
                  استيراد الإعدادات (JSON)
                  <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
                >
                  استعادة الافتراضي
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mr-auto rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20"
                >
                  تسجيل خروج
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
