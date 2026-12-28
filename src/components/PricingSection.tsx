import { PRICING_PLANS } from '../data/dinatiData';
import { buildWhatsAppLicenseUrl, type SiteConfig } from '../utils/siteConfig';

interface PricingSectionProps {
  config: SiteConfig;
}

export function PricingSection({ config }: PricingSectionProps) {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold text-amber-400">التراخيص والاشتراكات</span>
        <h2 className="mt-2 text-balance text-3xl font-black text-white sm:text-4xl">
          باقات مرنة تناسب <span className="text-gold-gradient">حجم عملك</span>
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          احصل على مفتاح الترخيص الخاص بمتجرك مباشرة عبر واتساب.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRICING_PLANS.map((plan, index) => {
          const delayClass = index > 0 ? `reveal-delay-${Math.min(index, 3)}` : '';
          const whatsappUrl = buildWhatsAppLicenseUrl(config, plan.orderLabel);

          return (
            <div
              key={plan.id}
              className={
                plan.isPopular
                  ? `glass-card reveal ${delayClass} relative flex flex-col justify-between rounded-3xl border-amber-500/60 p-7 shadow-[0_0_45px_-12px_rgba(245,158,11,0.3)]`
                  : `glass-card reveal ${delayClass} flex flex-col justify-between rounded-3xl p-7`
              }
            >
              {plan.isPopular && plan.popularBadge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-l from-amber-400 to-amber-600 px-3.5 py-1 text-[11px] font-black text-obsidian shadow-lg">
                  {plan.popularBadge}
                </span>
              )}

              <div>
                <h3
                  className={`text-lg font-extrabold ${
                    plan.isPopular ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  {plan.name}
                </h3>
                <p className={`mt-1 text-xs ${plan.isPopular ? 'text-slate-300' : 'text-slate-400'}`}>
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span
                    className={`text-4xl font-black tabular-nums ${
                      plan.isPopular ? 'text-gold-gradient' : 'text-white'
                    }`}
                    dir="ltr"
                  >
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  plan.isPopular
                    ? 'btn-gold mt-8 block w-full rounded-xl py-3 text-center text-xs font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300'
                    : 'mt-8 block w-full rounded-xl border border-amber-500/35 bg-amber-500/10 py-3 text-center text-xs font-extrabold text-amber-300 transition hover:bg-amber-500 hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
                }
              >
                اطلب مفتاح الترخيص عبر واتساب
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
