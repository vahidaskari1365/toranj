"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", fundType: "صندوق‌ها", msg: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent)
    return (
      <div className="card-l grid place-items-center p-12 text-center">
        <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-[rgba(80,183,13,0.12)] text-brand">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="m5 12 5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mb-3 text-xl font-extrabold text-inkd">
          درخواست شما ثبت شد
        </h3>
        <p className="max-w-sm text-sm leading-8 text-mut">
          کارشناسان ترنج در اولین فرصت برای گفت‌وگو با شما تماس می‌گیرند.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setForm({ name: "", phone: "", fundType: "صندوق‌ها", msg: "" });
          }}
          className="btn-ghost mt-6 px-6 py-3 text-sm"
        >
          ثبت درخواست جدید
        </button>
      </div>
    );

  const inputCls =
    "w-full rounded-2xl border border-lineL bg-white px-5 py-3.5 text-sm text-inkd outline-none transition-all placeholder:text-faint focus:border-[#50B70D]/60 focus:ring-4 focus:ring-[#50B70D]/10";

  return (
    <form onSubmit={submit} className="card-l p-8">
      <h3 className="mb-1.5 text-xl font-extrabold text-inkd">
        فرم درخواست مشاوره
      </h3>
      <p className="mb-7 text-[13px] leading-7 text-mut">
        اطلاعات تماس خود را ثبت کنید؛ کارشناسان ترنج در اولین فرصت با شما صحبت
        می‌کنند.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-[13px] font-semibold text-inkd">
            نام و نام خانوادگی *
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="مثلاً سارا محمدی"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-2 block text-[13px] font-semibold text-inkd">
            شماره همراه *
          </label>
          <input
            required
            dir="ltr"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="09xxxxxxxxx"
            className={`${inputCls} tabular text-right`}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-[13px] font-semibold text-inkd">
          موضوع درخواست
        </label>
        <div className="flex flex-wrap gap-2.5">
          {["صندوق‌ها", "سبدگردانی", "تامین مالی", "بازارگردانی", "سایر"].map(
            (t) => (
              <button
                type="button"
                key={t}
                onClick={() => setForm({ ...form, fundType: t })}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  form.fundType === t
                    ? "bg-[#3f9a0a] text-white"
                    : "border border-lineL bg-white text-mut hover:border-[#50B70D]/50"
                }`}
              >
                {t}
              </button>
            )
          )}
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-[13px] font-semibold text-inkd">
          توضیحات (اختیاری)
        </label>
        <textarea
          rows={4}
          value={form.msg}
          onChange={(e) => setForm({ ...form, msg: e.target.value })}
          placeholder="مثلاً می‌خواهم برای بازنشستگی سرمایه‌گذاری کنم…"
          className={`${inputCls} resize-none`}
        />
      </div>

      <button type="submit" className="btn-primary mt-7 w-full justify-center px-6 py-4 text-sm">
        <span className="relative z-10">ثبت درخواست مشاوره</span>
        <span className="sweep" />
        <svg width="16" height="16" viewBox="0 0 24 24" className="relative z-10">
          <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </button>
      <p className="mt-4 text-center text-[11px] leading-6 text-faint">
        با ثبت فرم، درخواست شما برای هماهنگی تماس به تیم ترنج ارجاع می‌شود.
      </p>
    </form>
  );
}
