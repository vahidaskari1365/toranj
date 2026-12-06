"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import HeroParticles from "./HeroParticles";
import Link from "next/link";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#040906] vignette"
    >
      {/* particle logo assembly */}
      <HeroParticles />

      {/* deep gradient + auroras */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_10%,#0d2214_0%,transparent_60%),radial-gradient(ellipse_60%_50%_at_15%_80%,#0a1c11_0%,transparent_55%)]" />
      <div
        className="aurora aurora-green anim-aurora"
        style={{ width: 620, height: 620, top: "-12%", right: "-6%" }}
      />
      <div
        className="aurora aurora-emerald anim-aurora"
        style={{ width: 540, height: 540, bottom: "-18%", left: "-8%", animationDelay: "-6s" }}
      />
      <div
        className="aurora aurora-gold anim-aurora"
        style={{ width: 360, height: 360, top: "40%", left: "30%", animationDelay: "-11s" }}
      />


      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(140,220,160,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(140,220,160,0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(70% 60% at 50% 45%, #000 30%, transparent 75%)",
        }}
      />

      {/* content */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24 pb-16"
      >
        <div className="max-w-3xl lg:me-auto">
          <div className="section-tag mb-8 !text-[#7ee02c] !border-[#50B70D]/40 !bg-[#50B70D]/10">
            <span className="dot" />
            نهاد مالی ترنج — خدمات جامع بازار سرمایه
          </div>

          <h1 className="display-xl mb-7 text-[clamp(2.5rem,6.6vw,4.9rem)] text-[#eef4ef]">
            <span className="line-mask">
              <span>آینده‌ی دارایی شما،</span>
            </span>
            <span className="line-mask" style={{ transitionDelay: "160ms" }}>
              <span>
                <span className="text-gradient-brand !bg-[linear-gradient(100deg,#d6ff9e,#50b70d_45%,#a8e063)] !bg-clip-text !text-transparent">
                  سبزِ
                </span>{" "}
                <span className="text-gradient-gold !bg-[linear-gradient(100deg,#f4e2b0,#e3c57c_45%,#c9a24b)] !bg-clip-text !text-transparent">
                  درخشان
                </span>{" "}
                است.
              </span>
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-9 text-[#a7bfae]">
            از صندوق‌های سرمایه‌گذاری تا سبدگردانی اختصاصی، بازارگردانی و تامین
            مالی؛ مسیر سرمایه شما را حرفه‌ای، شفاف و آرام می‌سازیم.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/funds"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-l from-[#3f9a0a] to-[#2ba53b] px-8 py-4 font-bold text-[#f4fff0] shadow-[0_8px_40px_-8px_rgba(80,183,13,0.8)] transition-transform hover:scale-[1.04]"
            >
              <span className="relative z-10">شروع سرمایه‌گذاری</span>
              <svg width="18" height="18" viewBox="0 0 24 24" className="relative z-10 transition-transform group-hover:-translate-x-1">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-2xl border border-[rgba(140,220,160,0.26)] bg-white/[0.04] px-8 py-4 font-semibold text-[#eef4ef] backdrop-blur transition-all hover:border-[#50B70D]/60 hover:bg-[#50B70D]/10"
            >
              دریافت مشاوره
            </Link>
          </div>

          {/* trust chips */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-[#85a48f]">
            {[
              "۱۱ صندوق سرمایه‌گذاری",
              "+۱ میلیون سرمایه‌گذار",
              "۱۰۰ هزار میلیارد تومان دارایی",
            ].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-[#50b70d]">
                  <path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m8.8 12 2.2 2.2 4.2-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* floating gold orbs */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
        <div className="absolute left-[16%] top-[26%] anim-floaty">
          <div className="h-14 w-14 rounded-full bg-[radial-gradient(circle_at_32%_30%,#f6e7bb,#d9b25e_45%,#7a5a1d_90%)] shadow-[0_18px_50px_-10px_rgba(227,197,124,0.55)]" />
        </div>
        <div className="absolute left-[9%] bottom-[30%] anim-floaty" style={{ animationDelay: "-2.5s" }}>
          <div className="h-7 w-7 rounded-full bg-[radial-gradient(circle_at_32%_30%,#f6e7bb,#d9b25e_50%,#6d4f19_95%)] shadow-[0_10px_30px_-8px_rgba(227,197,124,0.5)]" />
        </div>
        <div className="absolute right-[7%] bottom-[22%] anim-floaty" style={{ animationDelay: "-4.5s" }}>
          <div className="h-9 w-9 rounded-full bg-[radial-gradient(circle_at_32%_30%,#d6ff9e,#50b70d_55%,#1d5a2a_95%)] shadow-[0_12px_36px_-8px_rgba(80,183,13,0.6)]" />
        </div>
      </div>

      {/* rising market chart — ties hero to the site's subject */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-40 w-full opacity-[0.5]"
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="chart-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#50B70D" stopOpacity="0.1" />
            <stop offset="0.55" stopColor="#7EE02C" stopOpacity="0.8" />
            <stop offset="1" stopColor="#E3C57C" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#50B70D" stopOpacity="0.14" />
            <stop offset="1" stopColor="#50B70D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 150 C 90 146 140 120 220 118 C 320 116 360 88 460 84 C 560 80 600 100 700 74 C 800 50 840 66 940 44 C 1040 24 1090 34 1190 20 C 1290 8 1360 12 1440 4 L 1440 160 L 0 160 Z"
          fill="url(#chart-fill)"
        />
        <path
          d="M0 150 C 90 146 140 120 220 118 C 320 116 360 88 460 84 C 560 80 600 100 700 74 C 800 50 840 66 940 44 C 1040 24 1090 34 1190 20 C 1290 8 1360 12 1440 4"
          stroke="url(#chart-g)"
          strokeWidth="2.5"
          strokeDasharray="2400"
          style={{ animation: "dashChart 6s cubic-bezier(0.16,1,0.3,1) forwards" }}
        />
        <circle cx="1190" cy="20" r="4" fill="#7EE02C">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="940" cy="44" r="3" fill="#E3C57C">
          <animate attributeName="opacity" values="1;0.3;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* scroll hint */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-[rgba(140,220,160,0.26)] p-1.5">
          <span className="block h-2 w-1 rounded-full bg-[#50B70D] [animation:scrollHint_1.8s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
