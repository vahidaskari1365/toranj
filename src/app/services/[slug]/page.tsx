import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CtaBand, FaqList } from "@/components/PageBits";
import { SERVICES } from "@/lib/data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.title} | خدمات مالی ترنج`,
    description: s.short,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} | ترنج`, images: [{ url: s.image }] },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "خانه", item: "https://toranjcapital.com/" },
          { "@type": "ListItem", position: 2, name: "خدمات مالی", item: "https://toranjcapital.com/services" },
          { "@type": "ListItem", position: 3, name: s.title },
        ],
      },
      {
        "@type": "Service",
        name: s.title,
        description: s.desc,
        provider: {
          "@type": "FinancialService",
          name: "مشاور سرمایه‌گذاری ترنج",
          url: "https://toranjcapital.com",
        },
        areaServed: "IR",
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <main>
        <section className="page-hero-g border-b border-[rgba(150,230,170,0.1)] pb-14 pt-36">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 460, height: 460, top: "-30%", left: "14%" }}
          />
          <div className="relative mx-auto max-w-6xl px-6">
            <nav aria-label="مسیر صفحه" className="g-mut mb-6 flex items-center gap-2 text-[13px]">
              <Link href="/" className="transition-colors hover:text-[#a4e75a]">خانه</Link>
              <span className="g-faint">/</span>
              <Link href="/services" className="transition-colors hover:text-[#a4e75a]">خدمات مالی</Link>
              <span className="g-faint">/</span>
              <span className="font-semibold text-[#eef4ef]">{s.title}</span>
            </nav>
            <span className="tag-g mb-5"><span className="dot" />خدمت {s.index}</span>
            <h1 className="display-xl mb-4 text-4xl text-[#f2f7f2] lg:text-6xl">{s.title}</h1>
            <p className="g-mut max-w-2xl text-base leading-8">{s.short}</p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Reveal>
                <div className="mb-10 overflow-hidden rounded-3xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.title} className="h-72 w-full object-cover" />
                </div>
                <h2 className="display-xl mb-5 text-2xl lg:text-3xl">شرح خدمت</h2>
                <p className="mb-8 text-base leading-8 text-mut">{s.desc}</p>

                <h2 className="display-xl mb-5 text-2xl lg:text-3xl">چیزی که دریافت می‌کنید</h2>
                <ul className="mb-10 grid gap-3 sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="card-l flex items-start gap-3 p-5">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgba(80,183,13,0.12)] text-brand">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                          <path d="m5 12 5 5L20 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-[13px] leading-7 text-inkd">{b}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="display-xl mb-5 text-2xl lg:text-3xl">مناسب چه کسانی</h2>
                <div className="mb-10 grid gap-3">
                  {s.forWho.map((w) => (
                    <div key={w} className="flex items-center gap-3 rounded-2xl border border-lineL bg-paper2 px-5 py-4">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-brand shadow-[0_0_8px_rgba(80,183,13,0.6)]" />
                      <span className="text-sm text-inkd">{w}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside>
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <div className="card-l p-7">
                  <h3 className="mb-5 text-lg font-extrabold text-inkd">فرآیند کار</h3>
                  <ol className="relative space-y-6 border-r border-lineL pr-6">
                    {s.process.map((p, i) => (
                      <li key={p.t} className="relative">
                        <span className="absolute -right-[31px] top-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-l from-[#3f9a0a] to-[#2ba53b] text-[10px] font-bold text-white">
                          {["۱", "۲", "۳", "۴"][i]}
                        </span>
                        <div className="text-sm font-bold text-inkd">{p.t}</div>
                        <div className="mt-1 text-[12px] leading-6 text-mut">{p.d}</div>
                      </li>
                    ))}
                  </ol>
                  <div className="hairline-green my-6" />
                  <Link href="/contact" className="btn-primary w-full justify-center px-6 py-3.5 text-sm">
                    <span className="relative z-10">درخواست این خدمت</span>
                    <span className="sweep" />
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        <section className="sec-green py-16">
          <div
            className="aurora aurora-emerald anim-aurora"
            style={{ width: 500, height: 500, bottom: "-30%", right: "-6%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-10 text-center">
              <span className="tag-g mb-5">
                <span className="dot" />
                شفافیت، از پاسخ شروع می‌شود
              </span>
              <h2 className="display-xl text-2xl text-[#f2f7f2] lg:text-3xl">
                سوالات متداول درباره {s.title}
              </h2>
            </Reveal>
            <FaqList items={s.faq} tone="dark" />
          </div>
        </section>

        <CtaBand
          title="همین امروز مسیر را باز کنید"
          sub="کارشناسان ترنج برای ارزیابی شرایط شما و ارائه راهکار مناسب آماده‌اند."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
