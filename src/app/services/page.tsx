import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/PageBits";
import { SERVICES, STEPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "خدمات مالی ترنج | سبدگردانی، بازارگردانی، تامین مالی و جسورانه",
  description:
    "خدمات مالی شرکت مشاور سرمایه‌گذاری ترنج: سبدگردانی اختصاصی، بازارگردانی بر پایه تحلیل، تامین مالی شرکت‌ها، سرمایه‌گذاری جسورانه و تامین مالی جمعی (ترنج کراد).",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "خدمات مالی ترنج",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `https://toranjcapital.com/services/${s.slug}`,
    })),
  };

  return (
    <>
      <main>
        <PageHero
          crumb="خدمات مالی"
          tag="۵ خدمت اصلی"
          title="خدمات مالی ترنج"
          sub="از مدیریت دارایی شخصی شما تا تامین مالی کسب‌وکارتان؛ هر خدمت، یک ستون است و با هم، معماری کامل مالی شما را می‌سازند."
        />

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-6 md:grid-cols-2">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.07} className={i === 0 ? "md:col-span-2" : ""}>
                  <Link
                    href={`/services/${s.slug}`}
                    className={`card-l spot-card group relative flex flex-col overflow-hidden ${
                      i === 0 ? "md:flex-row md:items-stretch md:gap-8" : ""
                    }`}
                    data-cursor="hover"
                  >
                    <div
                      className={`img-frame kenburns relative overflow-hidden ${
                        i === 0 ? "h-56 md:h-auto md:w-1/2 md:shrink-0" : "h-44"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent md:bg-gradient-to-l" />
                      <span className="chip-glass absolute top-4 right-4 !bg-black/45 text-[#7ee02c]">
                        {s.index}
                      </span>
                    </div>

                    <div
                      className={`relative flex flex-1 flex-col p-7 ${
                        i === 0 ? "md:justify-center" : ""
                      }`}
                    >
                      <span
                        className="wm-num text-8xl hidden lg:block"
                        style={{ bottom: 8, left: 14 }}
                      >
                        {s.index}
                      </span>
                      <h2 className="mb-3 text-2xl font-extrabold text-inkd transition-colors group-hover:text-brand">
                        {s.title}
                      </h2>
                      <p className="mb-6 text-sm leading-7 text-mut">
                        {i === 0 ? s.desc.slice(0, 160) + "…" : s.short}
                      </p>
                      <span className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand transition-all duration-500 group-hover:-translate-x-1">
                        جزئیات خدمت
                        <svg width="15" height="15" viewBox="0 0 24 24">
                          <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* process — GREEN band */}
        <section className="sec-green py-16 lg:py-20">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 540, height: 540, top: "-28%", left: "10%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-12 text-center">
              <span className="tag-g mb-5">
                <span className="dot" />
                مسیر همکاری
              </span>
              <h2 className="display-xl text-2xl text-[#f2f7f2] lg:text-4xl">
                از گفت‌وگو تا نتیجه، در{" "}
                <span className="text-gradient-brand-l">۴ قدم</span>
              </h2>
            </Reveal>
            <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <span className="absolute right-[12%] left-[12%] top-12 hidden h-px bg-gradient-to-l from-[#7ee02c]/40 via-[#e3c57c]/40 to-[#7ee02c]/40 lg:block" />
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1}>
                  <div className="relative text-center">
                    <span className="relative z-10 mb-5 grid h-24 w-24 mx-auto place-items-center rounded-full border-2 border-[rgba(126,224,44,0.35)] bg-[rgba(80,183,13,0.12)] text-3xl font-black text-gradient-brand-l shadow-[0_10px_36px_-12px_rgba(80,183,13,0.5)]">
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
          </div>
        </section>

        <CtaBand
          title="کدام خدمت به کار شما می‌آید؟"
          sub="اگر مطمئن نیستید کدام راهکار مناسب شرایط شماست، کارشناسان ترنج با یک گفت‌وگوی کوتاه مسیر را مشخص می‌کنند."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
