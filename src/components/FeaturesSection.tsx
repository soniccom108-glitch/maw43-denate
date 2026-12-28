import type { MouseEvent, ReactNode } from 'react';

interface FeatureItem {
  id: string;
  title: string;
  description: ReactNode;
  accent: 'amber' | 'emerald';
  delayClass: string;
  icon: ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'local-safe',
    title: 'حفظ محلي آمن 100%',
    description:
      'جميع بيانات عملائك وديونك محفوظة على جهازك مباشرة بدون أي اعتماد على الإنترنت أو السحابة الخارجية.',
    accent: 'amber',
    delayClass: '',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    id: 'multi-currency',
    title: 'دعم متعدد العملات',
    description: (
      <>
        ليرة سورية <span className="font-mono text-amber-300">SYP</span>، دولار أمريكي{' '}
        <span className="font-mono text-amber-300">USD</span>، ليرة تركية{' '}
        <span className="font-mono text-amber-300">TRY</span>، مع إمكانية إضافة عملات جديدة بأسعار صرف
        مخصصة.
      </>
    ),
    accent: 'amber',
    delayClass: 'reveal-delay-1',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: 'statements',
    title: 'كشوفات حساب احترافية',
    description:
      'استعرض كشف حساب مفصّل لكل عميل حسب الفترة: يومي، شهري، سنوي، أو كل الفترات مع حساب الصافي تلقائياً.',
    accent: 'amber',
    delayClass: 'reveal-delay-2',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    id: 'share-export',
    title: 'مشاركة واتساب + PDF + Excel',
    description:
      'أرسل ملخص كشف الحساب لعميلك عبر واتساب فوراً، أو اطبعه كملف PDF أنيق، أو صدّره كـ Excel/CSV.',
    accent: 'emerald',
    delayClass: '',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
        />
      </svg>
    ),
  },
  {
    id: 'backup',
    title: 'نسخ احتياطي واستعادة',
    description: (
      <>
        احفظ نسخة كاملة من بياناتك بضغطة زر عبر ملفات <span className="font-mono text-amber-300">JSON</span>{' '}
        واستعدها في أي وقت على أي جهاز.
      </>
    ),
    accent: 'amber',
    delayClass: 'reveal-delay-1',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
        />
      </svg>
    ),
  },
  {
    id: 'licensing',
    title: 'حسابات متاجر ونظام تراخيص',
    description:
      'أنشئ حساباً خاصاً بمتجرك مع كلمة مرور ومفتاح ترخيص مخصص، ولوحة إدارة متكاملة للمشتركين.',
    accent: 'amber',
    delayClass: 'reveal-delay-2',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
];

function handleSpotlightMove(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold text-amber-400">قوة الأداء والفخامة</span>
        <h2 className="mt-2 text-balance text-3xl font-black text-white sm:text-4xl">
          كل ما تحتاجه لإدارة ديونك <span className="text-gold-gradient">باحترافية مطلقة</span>
        </h2>
        <p className="mt-4 text-sm text-slate-400 sm:text-base">
          صُمّم «ديناتي» ليكون الأسرع والأكثر أماناً لأصحاب المتاجر والمستودعات والأعمال اليومية.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.id}
            onMouseMove={handleSpotlightMove}
            className={`glass-card spotlight-card reveal ${feature.delayClass} rounded-3xl p-7`}
          >
            <div
              className={
                feature.accent === 'emerald'
                  ? 'mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                  : 'mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400'
              }
            >
              {feature.icon}
            </div>
            <h3 className="text-lg font-extrabold text-white">{feature.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
