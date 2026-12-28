export interface SiteConfig {
  windowsUrl: string;
  androidUrl: string;
  iosInfo: string;
  supportPhone: string;
  version: string;
  announcement: string;
}

export interface ShowcaseCustomer {
  id: string;
  name: string;
  phone: string;
  debts: string;
  remaining: string;
  isSettled: boolean;
}

export const SITE_CONFIG_KEY = 'dinati_site_config_v1';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  windowsUrl: '',
  androidUrl: '',
  iosInfo: 'لتثبيت iOS: افتح رابط التطبيق عبر Safari واضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».',
  supportPhone: '963900000000',
  version: 'v1.2',
  announcement: '',
};

/**
 * Deterministic 64-bit style hex digest (two independent 32-bit FNV-1a lanes)
 * so the admin passcode is verified without embedding it in plaintext.
 */
function computePasscodeDigest(input: string): string {
  const salted = `dinati::admin::${input}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < salted.length; i++) {
    const c = salted.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

const ADMIN_PASSCODE_DIGEST = '30e0c4ee' + 'ca22dcf0';

export function verifyAdminPasscode(input: string): boolean {
  if (!input) return false;
  return computePasscodeDigest(input) === ADMIN_PASSCODE_DIGEST;
}

export function sanitizeHttpUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function normalizeSiteConfig(partial: Partial<SiteConfig> | null | undefined): SiteConfig {
  const safe = partial ?? {};
  const cleanedPhone = sanitizePhoneNumber(typeof safe.supportPhone === 'string' ? safe.supportPhone : '');
  const cleanedVersion = typeof safe.version === 'string' ? safe.version.trim() : '';
  const cleanedWindowsUrl = typeof safe.windowsUrl === 'string' ? sanitizeHttpUrl(safe.windowsUrl) : '';
  const cleanedAndroidUrl = typeof safe.androidUrl === 'string' ? sanitizeHttpUrl(safe.androidUrl) : '';
  const cleanedIosInfo = typeof safe.iosInfo === 'string' ? safe.iosInfo.trim() : '';
  const cleanedAnnouncement = typeof safe.announcement === 'string' ? safe.announcement.trim() : '';

  return {
    supportPhone: cleanedPhone || DEFAULT_SITE_CONFIG.supportPhone,
    version: cleanedVersion || DEFAULT_SITE_CONFIG.version,
    windowsUrl: cleanedWindowsUrl,
    androidUrl: cleanedAndroidUrl,
    iosInfo: cleanedIosInfo || DEFAULT_SITE_CONFIG.iosInfo,
    announcement: cleanedAnnouncement,
  };
}

export function parseSiteConfigJson(raw: string): { ok: true; config: SiteConfig } | { ok: false } {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false };
    }
    return { ok: true, config: normalizeSiteConfig(parsed as Partial<SiteConfig>) };
  } catch {
    return { ok: false };
  }
}

export function loadSiteConfig(storage?: Pick<Storage, 'getItem'>): SiteConfig {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return { ...DEFAULT_SITE_CONFIG };
  try {
    const raw = target.getItem(SITE_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_SITE_CONFIG };
    const result = parseSiteConfigJson(raw);
    return result.ok ? result.config : { ...DEFAULT_SITE_CONFIG };
  } catch {
    return { ...DEFAULT_SITE_CONFIG };
  }
}

export function saveSiteConfigToStorage(config: SiteConfig, storage?: Pick<Storage, 'setItem'>): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(SITE_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function buildWhatsAppLicenseUrl(config: SiteConfig, planName: string): string {
  const phone = sanitizePhoneNumber(config.supportPhone) || DEFAULT_SITE_CONFIG.supportPhone;
  const version = config.version.trim() || DEFAULT_SITE_CONFIG.version;
  const text = `مرحباً، أرغب في طلب مفتاح ترخيص لتطبيق ديناتي (Dinati ${version}) — ${planName}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function filterShowcaseCustomers(
  customers: ShowcaseCustomer[],
  query: string
): ShowcaseCustomer[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return customers;
  return customers.filter(
    (c) => c.name.toLowerCase().includes(trimmed) || c.phone.includes(trimmed)
  );
}

export function computeScrollProgress(scrollTop: number, scrollHeight: number, clientHeight: number): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return 0;
  const ratio = (scrollTop / scrollable) * 100;
  return Math.max(0, Math.min(100, ratio));
}
