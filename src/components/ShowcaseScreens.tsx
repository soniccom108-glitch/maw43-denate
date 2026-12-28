import { useState } from 'react';
import {
  SHOWCASE_CUSTOMERS,
  SHOWCASE_TRANSACTIONS,
  type ShowcaseTabId,
} from '../data/dinatiData';
import { filterShowcaseCustomers } from '../utils/siteConfig';

interface ShowcaseScreenViewProps {
  tab: ShowcaseTabId;
  onActionFeedback?: (msg: string) => void;
}

export function ShowcaseScreenView({ tab, onActionFeedback }: ShowcaseScreenViewProps) {
  const [customerQuery, setCustomerQuery] = useState('');

  if (tab === 'dashboard') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-[#121826] p-4">
            <p className="text-[11px] text-slate-400">إجمالي الديون</p>
            <p className="mt-1.5 text-right text-xl font-black tabular-nums text-rose-400" dir="ltr">
              4,850,000
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#121826] p-4">
            <p className="text-[11px] text-slate-400">إجمالي الدفعات</p>
            <p className="mt-1.5 text-right text-xl font-black tabular-nums text-emerald-400" dir="ltr">
              2,150,000
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/40 bg-[#121826] p-4">
            <p className="text-[11px] text-amber-300">الصافي المتبقي</p>
            <p className="mt-1.5 text-right text-xl font-black tabular-nums text-amber-400" dir="ltr">
              2,700,000
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#121826] p-4">
            <p className="text-[11px] text-slate-400">عدد العملاء</p>
            <p className="mt-1.5 text-right text-xl font-black tabular-nums text-white">148</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: نافذة إضافة عميل جديد متاحة داخل التطبيق المثبّت.')}
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-obsidian transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            + إضافة عميل جديد
          </button>
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: يمكنك تسجيل دين جديد بالعملة المطلوبة داخل التطبيق.')}
            className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            + تسجيل دين
          </button>
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: تسجيل الدفعات يحدّث الصافي المتبقي تلقائياً.')}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            + تسجيل دفعة
          </button>
        </div>

        <div className="space-y-2 rounded-2xl border border-slate-800 bg-[#121826] p-4 text-xs">
          <p className="mb-2 font-extrabold text-white">أحدث الحركات</p>
          <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950 p-3">
            <span className="min-w-0 truncate text-slate-300">
              <strong className="text-white">أبو محمد الحلبي</strong> • زيت نباتي
            </span>
            <span className="shrink-0 font-bold tabular-nums text-rose-400" dir="ltr">
              +320,000 SYP
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950 p-3">
            <span className="min-w-0 truncate text-slate-300">
              <strong className="text-white">متجر النور</strong> • دفعة نقدية
            </span>
            <span className="shrink-0 font-bold tabular-nums text-emerald-400" dir="ltr">
              -500,000 SYP
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'customers') {
    const filtered = filterShowcaseCustomers(SHOWCASE_CUSTOMERS, customerQuery);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="w-full max-w-xs">
            <span className="sr-only">ابحث عن عميل بالاسم أو الهاتف</span>
            <input
              type="search"
              value={customerQuery}
              onChange={(e) => setCustomerQuery(e.target.value)}
              placeholder="ابحث عن عميل بالاسم أو الهاتف..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: إضافة عميل جديد متاحة داخل تطبيق ديناتي.')}
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-obsidian transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            + عميل جديد
          </button>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {filtered.map((customer) => (
              <div
                key={customer.id}
                className="rounded-2xl border border-slate-800 bg-[#121826] p-4 text-xs"
              >
                <h4 className="text-sm font-extrabold text-white">{customer.name}</h4>
                <p className="mt-0.5 text-right font-mono text-slate-400" dir="ltr">
                  {customer.phone}
                </p>
                <div className="mt-3 space-y-1 border-t border-slate-800 pt-2">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">الديون:</span>
                    <span className="tabular-nums text-rose-400" dir="ltr">
                      {customer.debts}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 font-bold">
                    <span className="text-slate-200">المتبقي:</span>
                    <span
                      className={`tabular-nums ${customer.isSettled ? 'text-emerald-400' : 'text-amber-400'}`}
                      dir="ltr"
                    >
                      {customer.remaining}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-[#121826] p-8 text-center text-xs text-slate-400">
            لا يوجد عميل مطابق للبحث «{customerQuery}».
          </div>
        )}
      </div>
    );
  }

  if (tab === 'transactions') {
    return (
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#121826]">
        <table className="w-full min-w-[480px] text-right text-xs">
          <thead className="border-b border-slate-800 bg-slate-900 text-slate-400">
            <tr>
              <th className="p-3 font-bold">التاريخ</th>
              <th className="p-3 font-bold">العميل</th>
              <th className="p-3 font-bold">النوع</th>
              <th className="p-3 font-bold">البيان</th>
              <th className="p-3 font-bold">المبلغ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {SHOWCASE_TRANSACTIONS.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-white/[0.02]">
                <td className="p-3 font-mono tabular-nums text-slate-400" dir="ltr">
                  {row.date}
                </td>
                <td className="p-3 font-bold text-white">{row.customer}</td>
                <td className={`p-3 font-bold ${row.isPayment ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {row.type}
                </td>
                <td className="p-3 text-slate-300">{row.note}</td>
                <td
                  className={`p-3 font-bold tabular-nums ${row.isPayment ? 'text-emerald-400' : 'text-amber-300'}`}
                  dir="ltr"
                >
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-[#121826] p-3">
        <span className="text-xs font-bold text-white">كشف حساب العميل: أبو محمد الحلبي</span>
        <div className="flex flex-wrap gap-2 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: إرسال ملخص كشف الحساب عبر واتساب متاح داخل التطبيق.')}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white transition hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            إرسال واتساب
          </button>
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: طباعة كشف الحساب بصيغة PDF متاحة داخل التطبيق.')}
            className="rounded-lg bg-sky-600 px-3 py-1.5 text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            طباعة / PDF
          </button>
          <button
            type="button"
            onClick={() => onActionFeedback?.('معاينة تفاعلية: تصدير الجدول بصيغة Excel/CSV متاح داخل التطبيق.')}
            className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            تصدير Excel/CSV
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#121826] p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <p className="font-extrabold text-amber-300">مملكة الغذاء</p>
            <p className="text-slate-400">الفترة: هذا الشهر</p>
          </div>
          <div className="space-y-0.5 text-left">
            <p className="tabular-nums text-rose-400">الديون: 950,000 SYP</p>
            <p className="tabular-nums text-emerald-400">الدفعات: 500,000 SYP</p>
            <p className="font-bold tabular-nums text-amber-400">المتبقي: 450,000 SYP</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950 p-3">
          <span className="text-white">زيت نباتي + سكر 10كغ</span>
          <span className="shrink-0 font-bold tabular-nums text-rose-400" dir="ltr">
            دين +320,000 SYP
          </span>
        </div>
      </div>
    </div>
  );
}
