"use client";

import Link from "next/link";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import { FundCard, CtaBand, FaqList } from "@/components/PageBits";
import { FUNDS, SERVICES, STEPS, FAQS, CLIENTS } from "@/lib/data";

export default function HomeClient() {
  const featuredFunds = ["rose-gold", "afran", "sarv", "tameshk"]
    .map((s) => FUNDS.find((f) => f.slug === s)!)
    .filter(Boolean);

  return (
    <div className="bg-paper">
      <Preloader />
      <div className="noise-overlay" aria-hidden />
      <main>
        <Hero />
        <Stats />

        {/* ============ چرا ترنج — WHITE (h3) ============ */}
        <section className="border-y border-lineL bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-14 max-w-3xl">
              <span className="section-tag mb-5">
                <span className="dot" />
                چرا ترنج؟
              </span>
              <h2 className="display-xl mb-5 text-3xl text-inkd lg:text-5xl">
                یک نهاد مالی، <span className="text-gradient-brand">طیف کامل</span>{" "}
                خدمات بازار سرمایه
              </h2>
              <p className="text-mut text-base leading-8">
                شرکت ترنج یک نهاد مالی است که طیف متنوعی از خدمات بازار سرمایه را
                ارائه می‌دهد؛ با نگاهی متفاوت، شفاف و حرفه‌ای. از انتخاب صندوق تا
                طراحی سبد اختصاصی، همه‌چیز زیر یک سقف سبز.
              </p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {[
                {
                  t: "تنوع راهکار",
                  d: "۱۱ صندوق برای هر سطح ریسک‌پذیری، از درآمد ثابت تا اهرمی و ارزی؛ هر جا سرمایه‌تان هست، یک راهکار سبز آماده است.",
                  icon: "M3 13h4v7H3v-7Zm7-6h4v13h-4V7Zm7-5h4v18h-4V2Z",
                  span: "lg:col-span-3",
                  n: "۰۱",
                },
                {
                  t: "مدیریت حرفه‌ای",
                  d: "تیم تحلیلگر و مدیران با تجربه بازارهای داخلی و بین‌المللی.",
                  icon: "M12 3 2 8l10 5 10-5-10-5Zm0 7L2 15l10 5 10-5-10-5Z",
                  span: "lg:col-span-3",
                  n: "۰۲",
                },
                {
                  t: "شفافیت کامل",
                  d: "گزارش‌های دوره‌ای روشن؛ شما همیشه می‌دانید سرمایه کجاست.",
                  icon: "M12 2a10 10 0 1 0 10 10h-10V2Zm2-1v9h9A9 9 0 0 0 14 1Z",
                  span: "lg:col-span-2",
                  n: "۰۳",
                },
                {
                  t: "نقدشوندگی",
                  d: "واحدهای صندوق‌ها قابل معامله روزانه؛ سرمایه پارک نمی‌شود و هر لحظه که بخواهید در دسترس است.",
                  icon: "M7 18h10M7 14h10M10 3h4l1 4a4 4 0 0 1-6 0l1-4Zm-2 4h8l-1 11H9L8 7Z",
                  span: "lg:col-span-4",
                  n: "۰۴",
                },
              ].map((c, i) => (
                <Reveal key={c.t} delay={i * 0.08} className={c.span}>
                  <div className="card-l spot-card group relative h-full p-7" data-cursor="hover">
                    <span className="wm-num text-7xl" style={{ top: 18, left: 22 }}>
                      {c.n}
                    </span>
                    <span className="tile-icon mb-5 grid h-12 w-12 place-items-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d={c.icon} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
                      </svg>
                    </span>
                    <h3 className="mb-2.5 text-lg font-extrabold text-inkd">{c.t}</h3>
                    <p className="text-mut text-[13px] leading-7">{c.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ مسیر شروع — GREEN ============ */}
        <section className="sec-green py-20 lg:py-28">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 560, height: 560, top: "-22%", right: "-6%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-14 text-center">
              <span className="tag-g mb-5">
                <span className="dot" />
                مسیر شروع
              </span>
              <h2 className="display-xl text-3xl text-[#f2f7f2] lg:text-5xl">
                سرمایه‌گذاری، در <span className="text-gradient-brand-l">۴ قدم</span> ساده
              </h2>
            </Reveal>

            <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <span className="absolute right-[12%] left-[12%] top-12 hidden h-px bg-gradient-to-l from-[#7ee02c]/40 via-[#e3c57c]/40 to-[#7ee02c]/40 lg:block" />
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1}>
                  <div className="relative text-center">
                    <span className="relative z-10 mb-5 grid h-24 w-24 mx-auto place-items-center rounded-full border-2 border-[rgba(126,224,44,0.35)] bg-[rgba(80,183,13,0.12)] text-3xl font-black text-gradient-brand-l shadow-[0_10px_36px_-12px_rgba(80,183,13,0.5)] backdrop-blur transition-transform duration-500 hover:scale-105">
                      {s.n}
                    </span>
                    <h3 className="mb-2.5 text-lg font-extrabold text-[#f2f7f2]">{s.title}</h3>
                    <p className="g-mut mx-auto max-w-[240px] text-[13px] leading-7">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 text-center">
              <Link href="/contact" className="btn-ghost-g group px-8 py-4 text-sm">
                <span className="relative z-10">مشاوره رایگان شروع کنید</span>
                <svg width="16" height="16" viewBox="0 0 24 24" className="relative z-10 transition-transform group-hover:-translate-x-1">
                  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ============ صندوق‌ها preview — WHITE tint ============ */}
        <section className="border-y border-lineL bg-paper2 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="section-tag mb-5">
                  <span className="dot" />
                  صندوق‌های ترنج
                </span>
                <h2 className="display-xl text-3xl text-inkd lg:text-5xl">
                  برای هر ریسک‌پذیری، یک{" "}
                  <span className="text-gradient-brand">راهکار سبز</span>
                </h2>
              </div>
              <Link href="/funds" className="btn-ghost group px-6 py-3.5 text-sm">
                مشاهده همه ۱۱ صندوق
                <svg width="15" height="15" viewBox="0 0 24 24" className="transition-transform group-hover:-translate-x-1">
                  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </Link>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredFunds.map((f, i) => (
                <FundCard key={f.slug} f={f} i={i} />
              ))}
            </div>

            <Reveal className="mt-10">
              <div className="card-l flex flex-col items-center justify-between gap-4 px-8 py-6 md:flex-row">
                <p className="text-mut max-w-xl text-sm leading-7">
                  <span className="font-bold text-goldD">تردید دارید؟</span> با پاسخ
                  به چند سوال ساده، سطح ریسک‌پذیری خود را بسنجید و بهترین پرتفوی
                  از صندوق‌های ترنج را دریافت کنید.
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#b9932f]/45 bg-[#b9932f]/10 px-6 py-3 text-sm font-bold text-goldD transition-all hover:bg-[#b9932f]/20"
                >
                  پیشنهاد سرمایه‌گذاری
                  <svg width="14" height="14" viewBox="0 0 24 24" className="transition-transform group-hover:-translate-x-1">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ خدمات مالی — GREEN ============ */}
        <section className="sec-green py-20 lg:py-28">
          <div
            className="aurora aurora-emerald anim-aurora"
            style={{ width: 560, height: 560, top: "-16%", left: "-8%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="tag-g mb-5">
                  <span className="dot" />
                  خدمات مالی ترنج
                </span>
                <h2 className="display-xl text-3xl text-[#f2f7f2] lg:text-5xl">
                  پنج ستونِ <span className="text-gradient-brand-l">قدرت مالی</span>
                </h2>
              </div>
              <Link href="/services" className="btn-ghost-g group px-6 py-3.5 text-sm">
                همه خدمات
                <svg width="15" height="15" viewBox="0 0 24 24" className="transition-transform group-hover:-translate-x-1">
                  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </Link>
            </Reveal>

            <div className="divide-y divide-[rgba(150,230,170,0.12)]">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.05}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group -mx-4 flex flex-col gap-4 rounded-2xl px-4 py-7 transition-colors duration-500 hover:bg-white/[0.035] md:flex-row md:items-center md:gap-8"
                  >
                    <span className="wm-num-g text-outline text-3xl font-black tabular w-14 shrink-0">
                      {s.index}
                    </span>
                    <h3 className="min-w-0 flex-1 text-xl font-extrabold text-[#f2f7f2] transition-colors group-hover:text-[#a4e75a] md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="g-mut min-w-0 flex-[1.4] text-sm leading-7">
                      {s.short}
                    </p>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[rgba(150,230,170,0.24)] text-[#9db8a5] transition-all duration-500 group-hover:border-[#7ee02c] group-hover:bg-[rgba(80,183,13,0.22)] group-hover:text-[#a4e75a]">
                      <svg width="15" height="15" viewBox="0 0 24 24" className="rotate-180">
                        <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ مشتریان — WHITE ============ */}
        <section className="border-b border-lineL bg-white py-14">
          <div className="mx-auto mb-8 max-w-6xl px-6">
            <Reveal className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="section-tag mb-4">
                  <span className="dot" />
                  شرکای ترنج
                </span>
                <h3 className="text-xl font-extrabold text-inkd">
                  همکاری با <span className="text-gradient-gold">برندهای بزرگ</span>
                </h3>
              </div>
              <span className="text-xs text-faint">
                مشتریان تامین مالی و بازارگردانی ترنج
              </span>
            </Reveal>
          </div>
          <div className="marquee-wrap mask-fade-x">
            <div className="marquee-track">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="mx-4 flex h-16 w-40 shrink-0 items-center justify-center rounded-2xl border border-lineL bg-white px-4 opacity-55 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 hover:border-[#50B70D]/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={`لوگوی ${c.name}`} className="max-h-9 max-w-[85%] object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ سوالات متداول — GREEN ============ */}
        <section className="sec-green py-20 lg:py-28">
          <div
            className="aurora aurora-emerald anim-aurora"
            style={{ width: 520, height: 520, bottom: "-30%", left: "-6%", animationDelay: "-8s" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-12 text-center">
              <span className="tag-g mb-5">
                <span className="dot" />
                سوالات متداول
              </span>
              <h2 className="display-xl text-3xl text-[#f2f7f2] lg:text-5xl">
                پاسخ <span className="text-gradient-brand-l">شفاف</span> به پرسش‌های شما
              </h2>
            </Reveal>
            <FaqList items={FAQS} tone="dark" />
          </div>
        </section>

        <CtaBand
          title="اولین قدم را با یک مشاوره بردارید"
          sub="کارشناسان ما برای مشاوره یا راهنمایی سرمایه‌گذاری در کنار شما هستند؛ از انتخاب صندوق تا طراحی سبد اختصاصی."
        />
      </main>
    </div>
  );
}
