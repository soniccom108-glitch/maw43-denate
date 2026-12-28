import { useCallback, useEffect, useRef, useState } from 'react';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { PricingSection } from './components/PricingSection';
import { SecretAdminModal } from './components/SecretAdminModal';
import { ShowcaseSection } from './components/ShowcaseSection';
import { Toast } from './components/Toast';
import type { ShowcaseTabId } from './data/dinatiData';
import {
  DEFAULT_SITE_CONFIG,
  computeScrollProgress,
  loadSiteConfig,
  saveSiteConfigToStorage,
  type SiteConfig,
} from './utils/siteConfig';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTabId>('dashboard');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const logoTapCountRef = useRef(0);
  const logoTapTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage(null);
  }, []);

  // Keep document title synchronized with configured version
  useEffect(() => {
    document.title = `ديناتي (Dinati) ${config.version} — دفتر الديون الذكي لأصحاب المتاجر والأعمال`;
  }, [config.version]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (logoTapTimerRef.current !== null) window.clearTimeout(logoTapTimerRef.current);
    };
  }, []);

  // Reading progress bar
  useEffect(() => {
    function updateProgress() {
      const progress = computeScrollProgress(
        document.documentElement.scrollTop,
        document.documentElement.scrollHeight,
        document.documentElement.clientHeight
      );
      setScrollProgress(progress);
    }
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Scroll reveal via IntersectionObserver
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (elements.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSaveConfig = useCallback((next: SiteConfig) => {
    setConfig(next);
    saveSiteConfigToStorage(next);
  }, []);

  const handleLogoTap = useCallback(() => {
    logoTapCountRef.current += 1;
    if (logoTapTimerRef.current !== null) {
      window.clearTimeout(logoTapTimerRef.current);
    }
    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
    }, 3000);

    if (logoTapCountRef.current >= 10) {
      logoTapCountRef.current = 0;
      if (logoTapTimerRef.current !== null) {
        window.clearTimeout(logoTapTimerRef.current);
        logoTapTimerRef.current = null;
      }
      setAdminOpen(true);
    }
  }, []);

  const handleDownloadFallback = useCallback(
    (platform: 'windows' | 'android' | 'ios') => {
      if (platform === 'windows') {
        showToast(
          `جارٍ تجهيز تحميل Dinati-Setup-${config.version}.exe لنظام Windows... (أضف الرابط من لوحة الإدارة)`
        );
      } else if (platform === 'android') {
        showToast(
          `جارٍ تجهيز تحميل Dinati-${config.version}.apk لنظام Android... (أضف الرابط من لوحة الإدارة)`
        );
      } else {
        showToast(config.iosInfo || DEFAULT_SITE_CONFIG.iosInfo);
      }
    },
    [config.version, config.iosInfo, showToast]
  );

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
        className="fixed right-0 top-0 z-50 h-[3px] bg-gradient-to-l from-amber-300 via-amber-500 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.8)] transition-[width] duration-100"
      />

      {/* Optional Announcement Banner (Controlled via Secret Admin Panel) */}
      {config.announcement.trim() !== '' && (
        <div
          role="region"
          aria-label="إعلان مهم"
          className="relative z-40 border-b border-amber-500/30 bg-gradient-to-l from-amber-500/15 via-amber-500/20 to-amber-500/15 px-4 py-2 text-center text-xs font-bold text-amber-200 backdrop-blur-md"
        >
          {config.announcement.trim()}
        </div>
      )}

      {/* Ambient Background Glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-pulse-glow absolute -top-40 right-1/4 h-[520px] w-[520px] rounded-full bg-amber-500/12 blur-[130px]" />
        <div
          className="animate-pulse-glow absolute -left-32 top-1/3 h-[460px] w-[460px] rounded-full bg-amber-600/8 blur-[140px]"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-emerald-500/5 blur-[130px]" />
      </div>

      {/* Header */}
      <Header version={config.version} onLogoTap={handleLogoTap} />

      {/* Main Content */}
      <main id="top" className="relative z-10">
        <HeroSection config={config} onDownload={handleDownloadFallback} />
        <FeaturesSection />
        <ShowcaseSection
          version={config.version}
          activeTab={showcaseTab}
          deviceMode={deviceMode}
          onTabChange={setShowcaseTab}
          onDeviceModeChange={setDeviceMode}
          onOpenLightbox={() => setLightboxOpen(true)}
          onActionFeedback={showToast}
        />
        <DownloadSection config={config} onDownload={handleDownloadFallback} />
        <PricingSection config={config} />
        <FaqSection />
      </main>

      <Footer />

      {/* Modals & Notifications */}
      <LightboxModal
        isOpen={lightboxOpen}
        tab={showcaseTab}
        onClose={() => setLightboxOpen(false)}
        onActionFeedback={showToast}
      />

      <SecretAdminModal
        isOpen={adminOpen}
        config={config}
        onClose={() => setAdminOpen(false)}
        onSaveConfig={handleSaveConfig}
        onToast={showToast}
      />

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
