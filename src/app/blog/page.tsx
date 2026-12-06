import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/PageBits";
import { POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "آموزش و اخبار ترنج | مقالات بازار سرمایه",
  description:
    "آموزش‌های ترنج و آخرین اخبار بازار سرمایه: صندوق ارزی چیست، ضریب بتا چیست، خبرهای صندوق‌های ترنج و تحلیل‌های تخصصی سرمایه‌گذاری.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <main>
        <PageHero
          crumb="آموزش و اخبار"
          tag="ژورنال ترنج"
          title="آموزش و اخبار ترنج"
          sub="آخرین اخبار صندوق‌ها و خدمات ترنج، همراه با آموزش‌های گام‌به‌گام بازار سرمایه؛ تصمیم‌های آگاهانه از دانش شروع می‌شود."
        />

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            {/* featured */}
            <Reveal>
              <Link
                href={`/blog/${first.slug}`}
                className="card-l spot-card group grid overflow-hidden md:grid-cols-2"
                data-cursor="hover"
              >
                <div className="img-frame kenburns relative h-64 overflow-hidden md:h-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={first.image}
                    alt={first.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="chip-glass absolute top-4 right-4 !bg-[#3f9a0a]/90">
                    {first.cat}
                  </span>
                </div>
                <div className="relative flex flex-col justify-center p-8">
                  <div className="mb-4 flex items-center gap-2.5 text-[12px] text-faint">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#50B70D] shadow-[0_0_8px_#50B70D]" />
                    {first.date}
                    <span className="g-faint">·</span>
                    {first.read} زمان مطالعه
                  </div>
                  <h2 className="mb-3 text-2xl font-extrabold leading-9 text-inkd transition-colors group-hover:text-brand lg:text-3xl">
                    {first.title}
                  </h2>
                  <p className="mb-6 text-sm leading-8 text-mut">{first.excerpt}</p>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(80,183,13,0.35)] bg-[rgba(80,183,13,0.07)] px-5 py-2.5 text-sm font-bold text-brand transition-all duration-500 group-hover:-translate-x-1 group-hover:bg-[rgba(80,183,13,0.16)]">
                    خواندن مطلب
                    <svg width="15" height="15" viewBox="0 0 24 24">
                      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* grid */}
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((n, i) => (
                <Reveal key={n.slug} delay={i * 0.07} className="h-full">
                  <Link
                    href={`/blog/${n.slug}`}
                    className="card-l kenburns group flex h-full flex-col overflow-hidden"
                  >
                    <div className="img-frame relative h-48 shrink-0 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={n.image}
                        alt={n.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <span className="chip-glass absolute top-3.5 right-4 !bg-black/45">
                        {n.cat}
                      </span>
                    </div>
                    <div className="relative flex flex-1 flex-col p-6">
                      <div className="mb-3 flex items-center gap-2 text-[11px] text-faint">
                        {n.date}
                        <span className="g-faint">·</span>
                        {n.read} زمان مطالعه
                      </div>
                      <h3 className="mb-3 text-base font-bold leading-7 text-inkd transition-colors group-hover:text-brand">
                        {n.title}
                      </h3>
                      <p className="line-clamp-2 text-[12px] leading-6 text-mut">
                        {n.excerpt}
                      </p>
                      <span className="mt-auto flex items-center justify-end pt-4">
                        <span className="grid h-8 w-8 place-items-center rounded-full border border-lineL text-mut transition-all duration-500 group-hover:border-[#50B70D] group-hover:bg-[#50B70D] group-hover:text-white">
                          <svg width="14" height="14" viewBox="0 0 24 24" className="rotate-180">
                            <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title="سوال آموزشی دارید؟"
          sub="از کارشناسان ترنج بپرسید؛ پاسخ شفاف و بدون پیچیدگی، بخشی از نگاه متفاوت ما به بازار سرمایه است."
        />
      </main>
    </>
  );
}
