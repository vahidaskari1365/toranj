"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import type { Fund } from "@/lib/data";

/* ---------- breadcrumb page hero (deep green band) ---------- */
export function PageHero({
  crumb,
  title,
  sub,
  tag,
}: {
  crumb: string;
  title: string;
  sub: string;
  tag?: string;
}) {
  return (
    <section className="page-hero-g border-b border-[rgba(150,230,170,0.1)] pb-16 pt-36">
      <div
        className="aurora aurora-green anim-aurora"
        style={{ width: 520, height: 520, top: "-42%", left: "16%" }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <nav
            aria-label="مسیر صفحه"
            className="g-mut mb-6 flex items-center gap-2 text-[13px]"
          >
            <Link href="/" className="transition-colors hover:text-[#a4e75a]">
              خانه
            </Link>
            <span className="g-faint">/</span>
            <span className="font-semibold text-[#eef4ef]">{crumb}</span>
          </nav>
          {tag && (
            <span className="tag-g mb-5">
              <span className="dot" />
              {tag}
            </span>
          )}
          <h1 className="display-xl mb-5 text-4xl text-[#f2f7f2] lg:text-6xl">
            {title}
          </h1>
          <p className="g-mut max-w-2xl text-base leading-8">{sub}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- risk meter ---------- */
export function RiskMeter({ risk, accent }: { risk: number; accent: string }) {
  return (
    <div
      className="flex items-center gap-1"
      title={`سطح ریسک ${risk} از ۵`}
      aria-label={`سطح ریسک ${risk} از ۵`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`risk-cell ${i < risk ? "on" : ""}`}
          style={{ ["--rc" as string]: accent }}
        />
      ))}
    </div>
  );
}

/* ---------- fund card (light on white · dark on green) ---------- */
const ACCENTS: Record<Fund["accent"], string> = {
  brand: "#3f9a0a",
  gold: "#b9932f",
  emerald: "#2ba53b",
};
const ACCENTS_DARK: Record<Fund["accent"], string> = {
  brand: "#7ee02c",
  gold: "#e3c57c",
  emerald: "#4ade80",
};

export function FundCard({
  f,
  i = 0,
  variant = "light",
}: {
  f: Fund;
  i?: number;
  variant?: "light" | "dark";
}) {
  const accent = ACCENTS[f.accent];
  const acc = variant === "dark" ? ACCENTS_DARK[f.accent] : accent;
  const dark = variant === "dark";
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <Link
        href={`/funds/${f.slug}`}
        className={`fund-card beam-host group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] transition-all duration-500 ${
          dark ? "card-g" : "card-l"
        }`}
        style={{ ["--acc" as string]: accent }}
      >
        <span
          className="beam"
          style={{
            ["--beam-color" as string]: acc,
            ["--beam-dur" as string]: `${5 + (i % 4)}s`,
          }}
        />
        {/* image */}
        <div className="img-frame relative h-40 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={f.image}
            alt={f.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
          <span className="chip-glass absolute top-3 right-3.5">{f.tag}</span>
          <span
            className="absolute bottom-3 right-3.5 grid h-9 min-w-9 place-items-center rounded-xl px-2.5 text-[12px] font-black text-white"
            style={{
              background: `linear-gradient(145deg, ${accent}f2, ${accent}cc)`,
              boxShadow: `0 8px 22px -6px ${accent}aa`,
            }}
          >
            {f.symbol}
          </span>
          <span
            className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-50"
            style={{ background: acc }}
          />
        </div>

        {/* body */}
        <div className="relative flex flex-1 flex-col p-6">
          <h3
            className={`mb-2 text-[17px] font-extrabold leading-7 transition-colors duration-300 group-hover:text-[var(--acc)] ${
              dark ? "text-[#f2f7f2]" : "text-inkd"
            }`}
          >
            {f.name}
          </h3>
          <p className={`mb-4 text-[13px] leading-6 ${dark ? "g-mut" : "text-mut"}`}>
            {f.short}
          </p>

          <div
            className={`mt-auto flex items-center justify-between gap-3 border-t pt-4 ${
              dark ? "border-[rgba(150,230,170,0.14)]" : "border-lineL"
            }`}
          >
            <div>
              <div className={`mb-1.5 text-[10px] ${dark ? "g-faint" : "text-faint"}`}>
                سطح ریسک
              </div>
              <RiskMeter risk={f.risk} accent={acc} />
            </div>
            <span
              className="inline-flex items-center gap-1.5 text-[12px] font-bold transition-all duration-500 group-hover:-translate-x-1"
              style={{ color: acc }}
            >
              مشاهده صندوق
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------- CTA band (vivid brand green, full-bleed) ---------- */
export function CtaBand({
  title,
  sub,
}: {
  title: string;
  sub: string;
}) {
  return (
    <section className="sec-vivid py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative px-2 py-6 text-center lg:px-16 lg:py-10">
            <span className="tag-g mx-auto mb-6 !border-[rgba(255,255,255,0.4)] !bg-white/15 !text-white">
              <span className="dot !bg-white !shadow-[0_0_10px_#fff]" />
              شروع مسیر
            </span>
            <h2 className="display-xl mx-auto max-w-2xl text-3xl text-white lg:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 mb-9 max-w-xl text-sm leading-8 text-white/85">
              {sub}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-white group relative overflow-hidden px-9 py-4 text-[15px]"
              >
                <span className="relative z-10">دریافت مشاوره سرمایه‌گذاری</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-[#2ba53b]/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </Link>
              <a
                href="tel:02191321200"
                className="btn-ghost-w px-8 py-4 text-[15px] tabular"
              >
                ۰۲۱-۹۱۳۲۱۲۰۰
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ accordion (light or dark tone) ---------- */
export function FaqList({
  items,
  tone = "light",
}: {
  items: { q: string; a: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`mx-auto max-w-3xl ${dark ? "faq-g" : ""}`}>
      {items.map((f, i) => (
        <details
          key={f.q}
          className={`group border-b py-1.5 ${
            dark ? "border-[rgba(150,230,170,0.12)]" : "border-lineL"
          }`}
          {...(i === 0 ? { open: true } : {})}
        >
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold transition-colors ${
              dark
                ? "text-[#eef4ef] group-open:text-[#a4e75a]"
                : "text-inkd group-open:text-brand"
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[13px] font-bold tabular ${
                  dark
                    ? "border-[rgba(150,230,170,0.2)] text-[#a4e75a]"
                    : "border-lineL text-brand"
                }`}
              >
                {["۱", "۲", "۳", "۴", "۵", "۶", "۷"][i] || i + 1}
              </span>
              {f.q}
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className={`shrink-0 transition-transform duration-300 group-open:rotate-45 ${
                dark ? "text-[#9db8a5]" : "text-mut"
              }`}
            >
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <p
            className={`pb-5 pr-11 text-sm leading-8 ${
              dark ? "text-[#9db8a5]" : "text-mut"
            }`}
          >
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}

/* ---------- risk guide (green education band) ---------- */
export function RiskGuide({
  items,
}: {
  items: { level: number; label: string; desc: string; funds: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-[rgba(150,230,170,0.14)] bg-white/[0.045] backdrop-blur">
      <div className="border-b border-[rgba(150,230,170,0.12)] px-7 py-5">
        <h2 className="text-lg font-extrabold text-[#f2f7f2]">
          راهنمای انتخاب بر اساس{" "}
          <span className="text-gradient-brand-l">سطح ریسک‌پذیری</span>
        </h2>
      </div>
      <div className="divide-y divide-[rgba(150,230,170,0.1)]">
        {items.map((r) => (
          <div
            key={r.level}
            className="flex flex-col gap-2 px-7 py-4 transition-colors hover:bg-white/[0.04] md:flex-row md:items-center md:gap-6"
          >
            <div className="flex w-44 shrink-0 items-center gap-3">
              <span className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`risk-cell ${i < r.level ? "on" : ""}`}
                    style={{ ["--rc" as string]: "#7ee02c" }}
                  />
                ))}
              </span>
              <span className="text-sm font-bold text-[#f2f7f2]">{r.label}</span>
            </div>
            <p className="g-mut flex-1 text-[13px] leading-7">{r.desc}</p>
            <p className="g-faint text-[12px]">{r.funds}</p>
          </div>
        ))}
      </div>
      <p className="g-faint border-t border-[rgba(150,230,170,0.12)] bg-black/20 px-7 py-4 text-[11px] leading-6">
        * ارقام بازدهی نمایشی است؛ برای بازدهی لحظه‌ای هر صندوق به صفحه همان
        صندوق یا سامانه جامع اطلاعات نهادهای مالی (کدال) مراجعه کنید.
      </p>
    </div>
  );
}
