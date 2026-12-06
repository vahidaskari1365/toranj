import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CtaBand, FundCard, RiskMeter } from "@/components/PageBits";
import { FUNDS } from "@/lib/data";

const ACCENTS: Record<string, string> = {
  brand: "#3f9a0a",
  gold: "#b9932f",
  emerald: "#2ba53b",
};
const ACCENTS_DARK: Record<string, string> = {
  brand: "#7ee02c",
  gold: "#e3c57c",
  emerald: "#4ade80",
};

export function generateStaticParams() {
  return FUNDS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = FUNDS.find((x) => x.slug === slug);
  if (!f) return {};
  return {
    title: `${f.name} | ترنج`,
    description: `${f.desc}`,
    alternates: { canonical: `/funds/${f.slug}` },
    openGraph: {
      title: `${f.name} | ترنج`,
      description: f.short,
      images: [{ url: f.image }],
    },
  };
}

export default async function FundPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = FUNDS.find((x) => x.slug === slug);
  if (!f) notFound();

  const accent = ACCENTS[f.accent];
  const accD = ACCENTS_DARK[f.accent];
  const related = FUNDS.filter((x) => x.type === f.type && x.slug !== f.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: "https://toranjcapital.com/" },
      { "@type": "ListItem", position: 2, name: "صندوق‌ها", item: "https://toranjcapital.com/funds" },
      { "@type": "ListItem", position: 3, name: f.name },
    ],
  };

  return (
    <>
      <main>
        {/* hero band — GREEN */}
        <section className="page-hero-g border-b border-[rgba(150,230,170,0.1)] pb-14 pt-36">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 460, height: 460, top: "-30%", right: "10%" }}
          />
          <div className="relative mx-auto max-w-6xl px-6">
            <nav aria-label="مسیر صفحه" className="g-mut mb-6 flex items-center gap-2 text-[13px]">
              <Link href="/" className="transition-colors hover:text-[#a4e75a]">خانه</Link>
              <span className="g-faint">/</span>
              <Link href="/funds" className="transition-colors hover:text-[#a4e75a]">صندوق‌ها</Link>
              <span className="g-faint">/</span>
              <span className="font-semibold text-[#eef4ef]">{f.name}</span>
            </nav>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span
                  className="mb-5 inline-flex rounded-full px-4 py-1.5 text-[12px] font-bold text-white"
                  style={{ background: accent }}
                >
                  {f.tag}
                </span>
                <h1 className="display-xl mb-4 text-4xl text-[#f2f7f2] lg:text-5xl">{f.name}</h1>
                <p className="g-mut text-base leading-8">{f.short}</p>
              </div>
              <div className="flex gap-4">
                <div className="card-g px-6 py-5 text-center">
                  <div className="g-faint mb-1 text-[11px]">نماد صندوق</div>
                  <div className="text-xl font-black" style={{ color: accD }}>
                    {f.symbol}
                  </div>
                </div>
                <div className="card-g px-6 py-5 text-center">
                  <div className="g-faint mb-2 text-[11px]">سطح ریسک</div>
                  <RiskMeter risk={f.risk} accent={accD} />
                  <div className="mt-2 text-[11px] font-bold" style={{ color: accD }}>
                    {f.riskLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* body */}
        <section className="py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Reveal>
                <div className="mb-10 overflow-hidden rounded-3xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.image}
                    alt={f.name}
                    className="h-72 w-full object-cover"
                  />
                </div>
                <h2 className="display-xl mb-5 text-2xl lg:text-3xl">
                  درباره {f.name}
                </h2>
                <p className="mb-8 text-base leading-8 text-mut">{f.desc}</p>

                <h2 className="display-xl mb-5 text-2xl lg:text-3xl">
                  ویژگی‌های کلیدی
                </h2>
                <ul className="mb-10 grid gap-3 sm:grid-cols-2">
                  {f.features.map((x) => (
                    <li key={x} className="card-l flex items-start gap-3 p-5">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" style={{ color: accent }}>
                        <path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="1.6" />
                        <path d="m8.8 12 2.2 2.2 4.2-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[13px] leading-7 text-inkd">{x}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-1">
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <div className="card-l p-7">
                  <h3 className="mb-3 text-lg font-extrabold text-inkd">
                    مناسب چه کسی است؟
                  </h3>
                  <p className="mb-6 text-sm leading-8 text-mut">{f.forWho}</p>
                  <div className="hairline-green mb-6" />
                  <p className="mb-5 text-[12px] leading-6 text-faint">
                    برای شروع، ثبت‌نام در سامانه سجام و احراز هویت لازم است؛
                    سپس واحدهای صندوق را از سکوهای معتبر تهیه کنید.
                  </p>
                  <Link href="/contact" className="btn-primary w-full justify-center px-6 py-3.5 text-sm">
                    <span className="relative z-10">دریافت مشاوره خرید</span>
                    <span className="sweep" />
                  </Link>
                  <p className="mt-4 text-center text-[11px] text-faint">
                    ارقام بازدهی نمایشی است؛ بازدهی لحظه‌ای را از کدال پیگیری کنید.
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        {/* related — GREEN */}
        {related.length > 0 && (
          <section className="sec-green py-16">
            <div
              className="aurora aurora-emerald anim-aurora"
              style={{ width: 480, height: 480, top: "-20%", left: "-8%" }}
            />
            <div className="mx-auto max-w-6xl px-6">
              <Reveal className="mb-10">
                <span className="tag-g mb-5">
                  <span className="dot" />
                  ادامه مسیر
                </span>
                <h2 className="display-xl text-2xl text-[#f2f7f2] lg:text-3xl">
                  صندوق‌های <span className="text-gradient-brand-l">هم‌گروه</span>
                </h2>
              </Reveal>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r, i) => (
                  <FundCard key={r.slug} f={r} i={i} variant="dark" />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand
          title="آماده شروع هستید؟"
          sub="کارشناسان ترنج پاسخ‌گوی سوالات شما درباره این صندوق و روند خرید واحدها هستند."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
