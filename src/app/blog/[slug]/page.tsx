import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/PageBits";
import { POSTS } from "@/lib/data";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} | ترنج`,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      images: [{ url: p.image }],
      publishedTime: p.isoDate,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();

  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "خانه", item: "https://toranjcapital.com/" },
          { "@type": "ListItem", position: 2, name: "آموزش و اخبار", item: "https://toranjcapital.com/blog" },
          { "@type": "ListItem", position: 3, name: p.title },
        ],
      },
      {
        "@type": "Article",
        headline: p.title,
        description: p.excerpt,
        image: `https://toranjcapital.com${p.image}`,
        datePublished: p.isoDate,
        author: { "@type": "Organization", name: "مشاور سرمایه‌گذاری ترنج" },
        publisher: {
          "@type": "Organization",
          name: "مشاور سرمایه‌گذاری ترنج",
        },
        mainEntityOfPage: `https://toranjcapital.com/blog/${p.slug}`,
      },
    ],
  };

  return (
    <>
      <main>
        <section className="page-hero-g border-b border-[rgba(150,230,170,0.1)] pb-14 pt-36">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 460, height: 460, top: "-35%", right: "16%" }}
          />
          <div className="relative mx-auto max-w-3xl px-6">
            <nav aria-label="مسیر صفحه" className="g-mut mb-6 flex items-center gap-2 text-[13px]">
              <Link href="/" className="transition-colors hover:text-[#a4e75a]">خانه</Link>
              <span className="g-faint">/</span>
              <Link href="/blog" className="transition-colors hover:text-[#a4e75a]">آموزش و اخبار</Link>
              <span className="g-faint">/</span>
              <span className="truncate font-semibold text-[#eef4ef]">{p.cat}</span>
            </nav>
            <h1 className="display-xl mb-5 text-3xl text-[#f2f7f2] lg:text-4xl">{p.title}</h1>
            <div className="g-mut flex flex-wrap items-center gap-4 text-[13px]">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M8 3v4m8-4v4M3 11h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                {p.date}
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                {p.read} زمان مطالعه
              </span>
              <span className="rounded-full border border-[rgba(150,230,170,0.25)] bg-white/5 px-3 py-1 font-bold text-[#a4e75a]">
                {p.cat}
              </span>
            </div>
          </div>
        </section>

        <article className="py-14">
          <div className="mx-auto max-w-3xl px-6">
            <Reveal>
              <div className="mb-10 overflow-hidden rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} className="h-72 w-full object-cover" />
              </div>
            </Reveal>

            {p.body.map((b, i) =>
              b.h ? (
                <Reveal key={i} y={24}>
                  <h2 className="mb-4 mt-10 text-2xl font-extrabold text-inkd">
                    {b.h}
                  </h2>
                </Reveal>
              ) : (
                <Reveal key={i} y={24}>
                  <p className="mb-6 text-[15px] leading-9 text-[#3a4c40]">{b.p}</p>
                </Reveal>
              )
            )}

            <Reveal>
              <div className="mt-12 rounded-3xl border border-[#B9932F]/35 bg-[#B9932F]/8 p-7">
                <h3 className="mb-2 font-extrabold text-goldD">
                  یادآوری مهم
                </h3>
                <p className="text-[13px] leading-7 text-[#3a4c40]">
                  این مطلب صرفاً جنبه آموزشی و اطلاع‌رسانی دارد و توصیه سرمایه‌گذاری
                  نیست. هر تصمیم سرمایه‌گذاری باید با توجه به شرایط شخصی، افق
                  زمانی و سطح ریسک‌پذیری شما گرفته شود.
                </p>
              </div>
            </Reveal>
          </div>
        </article>

        {/* related — GREEN */}
        <section className="sec-green py-16">
          <div
            className="aurora aurora-emerald anim-aurora"
            style={{ width: 460, height: 460, top: "-25%", left: "-6%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-10">
              <span className="tag-g mb-5">
                <span className="dot" />
                ادامه مطالب
              </span>
              <h2 className="display-xl text-2xl text-[#f2f7f2] lg:text-3xl">
                مطالب <span className="text-gradient-brand-l">مرتبط</span>
              </h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.07}>
                  <Link
                    href={`/blog/${o.slug}`}
                    className="kenburns group block overflow-hidden rounded-3xl border border-[rgba(150,230,170,0.14)] bg-white/[0.05] transition-all duration-500 hover:border-[rgba(126,224,44,0.45)] hover:bg-white/[0.08]"
                  >
                    <div className="relative h-44 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={o.image} alt={o.title} className="h-full w-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-base font-bold leading-7 text-[#f2f7f2] transition-colors group-hover:text-[#a4e75a]">
                        {o.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title="مسیر سرمایه‌گذاری خود را شروع کنید"
          sub="از آموزش تا اجرا؛ کارشناسان ترنج در تمام مسیر همراه شما هستند."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
