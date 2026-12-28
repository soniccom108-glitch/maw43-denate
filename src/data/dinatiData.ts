import type { ShowcaseCustomer } from '../utils/siteConfig';

export interface NavLinkItem {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { href: '#features', label: 'المزايا' },
  { href: '#showcase', label: 'معاينة التطبيق' },
  { href: '#download', label: 'التحميل' },
  { href: '#pricing', label: 'الباقات' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export type ShowcaseTabId = 'dashboard' | 'customers' | 'transactions' | 'statement';

export interface ShowcaseTabMeta {
  id: ShowcaseTabId;
  label: string;
  title: string;
}

export const SHOWCASE_TABS: ShowcaseTabMeta[] = [
  { id: 'dashboard', label: 'لوحة التحكم', title: 'شاشة لوحة التحكم الرئيسية' },
  { id: 'customers', label: 'العملاء', title: 'شاشة إدارة العملاء' },
  { id: 'transactions', label: 'الديون والدفعات', title: 'جدول الديون والدفعات الكامل' },
  { id: 'statement', label: 'كشف الحساب', title: 'شاشة كشف الحساب والتصدير' },
];

export const SHOWCASE_CUSTOMERS: ShowcaseCustomer[] = [
  {
    id: 'c1',
    name: 'أبو محمد الحلبي',
    phone: '963944123456',
    debts: '950,000',
    remaining: '450,000 SYP',
    isSettled: false,
  },
  {
    id: 'c2',
    name: 'متجر النور',
    phone: '963933987654',
    debts: '1,200,000',
    remaining: '700,000 SYP',
    isSettled: false,
  },
  {
    id: 'c3',
    name: 'سامر العبدالله',
    phone: '963955112233',
    debts: '345,000',
    remaining: '0 SYP',
    isSettled: true,
  },
];

export interface TransactionRow {
  id: string;
  date: string;
  customer: string;
  type: 'دين' | 'دفعة';
  note: string;
  amount: string;
  isPayment: boolean;
}

export const SHOWCASE_TRANSACTIONS: TransactionRow[] = [
  {
    id: 't1',
    date: '2026/12/28',
    customer: 'أبو محمد الحلبي',
    type: 'دين',
    note: 'زيت + سكر 10كغ',
    amount: '320,000 SYP',
    isPayment: false,
  },
  {
    id: 't2',
    date: '2026/12/27',
    customer: 'متجر النور',
    type: 'دفعة',
    note: 'دفعة نقدية',
    amount: '500,000 SYP',
    isPayment: true,
  },
  {
    id: 't3',
    date: '2026/12/26',
    customer: 'سامر العبدالله',
    type: 'دين',
    note: 'مستلزمات غذائية',
    amount: '145,000 SYP',
    isPayment: false,
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  orderLabel: string;
  description: string;
  price: string;
  period: string;
  isPopular?: boolean;
  popularBadge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'weekly',
    name: 'أسبوعي',
    orderLabel: 'الباقة الأسبوعية ($13)',
    description: 'للتجربة السريعة والعمل القصير',
    price: '$13',
    period: '/ أسبوع',
  },
  {
    id: 'monthly',
    name: 'شهري',
    orderLabel: 'الباقة الشهرية ($25)',
    description: 'مرونة كاملة لمتجرك شهرياً',
    price: '$25',
    period: '/ شهر',
  },
  {
    id: 'yearly',
    name: 'سنوي',
    orderLabel: 'الباقة السنوية ($120)',
    description: 'وفر أكثر مع سنة كاملة من الدعم',
    price: '$120',
    period: '/ سنة',
    isPopular: true,
    popularBadge: 'الأكثر طلباً • أفضل قيمة',
  },
  {
    id: 'lifetime',
    name: 'دائم (مدى الحياة)',
    orderLabel: 'الباقة الدائمة مدى الحياة ($400)',
    description: 'دفعة واحدة بدون أي تجديد',
    price: '$400',
    period: '/ للأبد',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-offline',
    question: 'هل يحتاج تطبيق «ديناتي» إلى اتصال بالإنترنت ليعمل؟',
    answer:
      'لا، يعمل تطبيق ديناتي محلياً على جهازك بالكامل 100%. يمكنك تسجيل الديون والدفعات واستعراض كشوفات الحساب حتى عند انقطاع الإنترنت التام.',
  },
  {
    id: 'faq-backup',
    question: 'كيف أحفظ بياناتي عند تغيير الهاتف أو الكمبيوتر؟',
    answer:
      'من قسم «النسخ الاحتياطي» داخل التطبيق، اضغط «تصدير نسخة احتياطية (JSON)» لحفظ ملف بياناتك، ثم يمكنك استيراده على أي جهاز آخر بضغطة زر.',
  },
  {
    id: 'faq-currencies',
    question: 'هل يدعم التطبيق أكثر من عملة في نفس الوقت؟',
    answer:
      'نعم، يأتي التطبيق جاهزاً بعملات SYP و USD و TRY، ويمكنك إضافة أي عملة أخرى وتحديد سعر الصرف الخاص بها بسهولة من نافذة إدارة العملات.',
  },
];
