import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SITE_CONFIG,
  SITE_CONFIG_KEY,
  buildWhatsAppLicenseUrl,
  computeScrollProgress,
  filterShowcaseCustomers,
  loadSiteConfig,
  normalizeSiteConfig,
  parseSiteConfigJson,
  sanitizeHttpUrl,
  sanitizePhoneNumber,
  saveSiteConfigToStorage,
  verifyAdminPasscode,
} from './siteConfig';

test('verifyAdminPasscode accepts valid passcode and rejects invalid ones', () => {
  assert.equal(verifyAdminPasscode('abood20042004'), true);
  assert.equal(verifyAdminPasscode('wrong-password'), false);
  assert.equal(verifyAdminPasscode(''), false);
});

test('sanitizeHttpUrl allows http/https and strips unsafe schemes', () => {
  assert.equal(sanitizeHttpUrl('https://example.com/dinati.exe'), 'https://example.com/dinati.exe');
  assert.equal(sanitizeHttpUrl('http://localhost:8080/app.apk'), 'http://localhost:8080/app.apk');
  assert.equal(sanitizeHttpUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeHttpUrl('not-a-url'), '');
  assert.equal(sanitizeHttpUrl('   '), '');
});

test('sanitizePhoneNumber strips non-digits cleanly', () => {
  assert.equal(sanitizePhoneNumber('+963 944-123-456'), '963944123456');
  assert.equal(sanitizePhoneNumber('abc'), '');
});

test('normalizeSiteConfig fills defaults for missing or invalid fields', () => {
  const result = normalizeSiteConfig({
    supportPhone: '+963-911-223-344',
    version: '  v1.4  ',
    windowsUrl: 'javascript:bad()',
    androidUrl: 'https://dinati.app/app.apk',
    iosInfo: '  ',
    announcement: '  تحديث جديد  ',
  });

  assert.equal(result.supportPhone, '963911223344');
  assert.equal(result.version, 'v1.4');
  assert.equal(result.windowsUrl, '');
  assert.equal(result.androidUrl, 'https://dinati.app/app.apk');
  assert.equal(result.iosInfo, DEFAULT_SITE_CONFIG.iosInfo);
  assert.equal(result.announcement, 'تحديث جديد');
});

test('parseSiteConfigJson handles valid JSON and rejects malformed or non-object payloads', () => {
  const ok = parseSiteConfigJson(JSON.stringify({ version: 'v2.0', supportPhone: '963900111222' }));
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.config.version, 'v2.0');
    assert.equal(ok.config.supportPhone, '963900111222');
  }
  assert.equal(parseSiteConfigJson('{bad json').ok, false);
  assert.equal(parseSiteConfigJson('["array"]').ok, false);
  assert.equal(parseSiteConfigJson('null').ok, false);
});

test('load/save site config round-trips through storage adapter', () => {
  const mem = new Map<string, string>();
  const storage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };

  assert.deepEqual(loadSiteConfig(storage), DEFAULT_SITE_CONFIG);

  const next = normalizeSiteConfig({ version: 'v1.3', announcement: 'عرض خاص' });
  saveSiteConfigToStorage(next, storage);
  assert.ok(mem.has(SITE_CONFIG_KEY));
  assert.deepEqual(loadSiteConfig(storage), next);
});

test('buildWhatsAppLicenseUrl encodes version, phone, and plan name', () => {
  const url = buildWhatsAppLicenseUrl(
    { ...DEFAULT_SITE_CONFIG, supportPhone: '+963 911 223 344', version: 'v1.5' },
    'الباقة السنوية ($120)'
  );
  assert.ok(url.startsWith('https://wa.me/963911223344?text='));
  assert.ok(decodeURIComponent(url).includes('v1.5'));
  assert.ok(decodeURIComponent(url).includes('الباقة السنوية ($120)'));
});

test('filterShowcaseCustomers filters by Arabic name or phone', () => {
  const list = [
    { id: '1', name: 'أبو محمد الحلبي', phone: '963944123456', debts: '1', remaining: '1', isSettled: false },
    { id: '2', name: 'متجر النور', phone: '963933987654', debts: '2', remaining: '2', isSettled: false },
  ];
  assert.equal(filterShowcaseCustomers(list, '').length, 2);
  assert.equal(filterShowcaseCustomers(list, 'النور').length, 1);
  assert.equal(filterShowcaseCustomers(list, 'النور')[0].id, '2');
  assert.equal(filterShowcaseCustomers(list, '944').length, 1);
  assert.equal(filterShowcaseCustomers(list, '944')[0].id, '1');
  assert.equal(filterShowcaseCustomers(list, 'غير موجود').length, 0);
});

test('computeScrollProgress clamps between 0 and 100 and handles non-scrollable pages', () => {
  assert.equal(computeScrollProgress(0, 800, 900), 0);
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 50);
  assert.equal(computeScrollProgress(1200, 2000, 1000), 100);
  assert.equal(computeScrollProgress(-50, 2000, 1000), 0);
});
