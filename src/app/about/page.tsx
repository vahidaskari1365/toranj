import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/PageBits";
import { ABOUT_TEXT, SHOWCASE } from "@/lib/data";

export const metadata: Metadata = {
  title: "درباره ترنج | مشاور سرمایه‌گذاری با نگاه متفاوت",
  description:
    "شرکت مشاور سرمایه‌گذاری ترنج؛ نهاد مالی با طیف کامل خدمات بازار سرمایه شامل صندوق‌های سرمایه‌گذاری، سبدگردانی اختصاصی، بازارگردانی، تامین مالی و سرمایه‌گذاری جسورانه.",
  alternates: { canonical: "/about" },
};

const faStats = [
  ["۱۰۰٬۰۰۰", "میلیارد تومان دارایی تحت مدیریت"],
  ["+۱٬۰۰۰٬۰۰۰", "سرمایه‌گذار"],
  ["۱۱", "صندوق سرمایه‌گذاری"],
  ["+۱۰۰", "سبد اختصاصی"],
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "شرکت مشاور سرمایه‌گذاری ترنج",
    alternateName: "Toranj Capital",
    url: "https://toranjcapital.com/about",
    description: ABOUT_TEXT.body1,
    email: "info@toranjcapital.com",
    telephone: "+98-21-91321200",
    address: {
      "@type": "PostalAddress",
      streetAddress: "بلوار نلسون ماندلا، خیابان گلفام، پلاک ۳۸",
      addressLocality: "تهران",
      addressCountry: "IR",
    },
  };

  return (
    <>
      <main>
        <PageHero
          crumb="درباره ترنج"
          tag="نهاد مالی ترنج"
          title={ABOUT_TEXT.title}
          sub={ABOUT_TEXT.body1}
        />

        {/* intro + values */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-5">
              <Reveal className="lg:col-span-3">
                <h2 className="display-xl mb-6 text-3xl lg:text-4xl">
                  نگاهی <span className="text-gradient-brand">متفاوت</span> به بازار سرمایه
                </h2>
                <p className="mb-4 text-base leading-8 text-mut">{ABOUT_TEXT.body2}</p>
                <p className="mb-8 text-base leading-8 text-mut">
                  نام «ترنج» برای محصولات مالی ما فقط یک برند نیست؛ یک نگاه است.
                  ترنج می‌خواهد تجربه سرمایه‌گذاری را از سطح یک فرآیند پیچیده و
                  مبهم، به سطحی درخشان، شفاف و قابل‌فهم برای همه برساند.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {ABOUT_TEXT.values.map((v) => (
                    <div key={v.t} className="card-l group p-6">
                      <span className="tile-icon mb-4 grid h-11 w-11 place-items-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M20 6.5 9.5 17 4 11.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <h3 className="mb-2 font-extrabold text-inkd">{v.t}</h3>
                      <p className="text-[13px] leading-7 text-mut">{v.d}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="lg:col-span-2" y={60}>
                <div className="relative">
                  <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(80,183,13,0.14),transparent_70%)] blur-2xl" />
                  <div className="kenburns relative overflow-hidden rounded-[2rem] border border-lineL">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/card-verify.jpg"
                      alt="اعتماد و شفافیت در ترنج"
                      className="h-[430px] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute right-6 bottom-6 left-6">
                      <div className="mb-1 text-4xl font-black text-gradient-gold tabular">
                        ۱۱
                      </div>
                      <div className="text-sm text-white/85">
                        صندوق فعال — از درآمد ثابت تا اهرمی
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* stats band — GREEN */}
        <section className="sec-green border-y border-[rgba(150,230,170,0.1)] py-14">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 480, height: 480, top: "-40%", right: "18%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {faStats.map(([v, l], i) => (
                <Reveal key={l} delay={i * 0.08} className="text-center">
                  <div className="mb-2 text-3xl font-black text-gradient-brand-l tabular lg:text-4xl">
                    {v}
                  </div>
                  <div className="g-mut text-[13px]">{l}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* parallax showcase */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-16 text-center">
              <span className="section-tag mb-5">
                <span className="dot" />
                چشم‌انداز ترنج
              </span>
              <h2 className="display-xl text-3xl lg:text-5xl">
                سفری که تازه <span className="text-gradient-brand">شروع شده</span>
              </h2>
            </Reveal>

            {SHOWCASE.map((item, i) => (
              <ShowcaseRow key={item.title} item={item} i={i} />
            ))}
          </div>
        </section>

        <CtaBand
          title="به جمع یک‌میلیون سرمایه‌گذار ترنج بپیوندید"
          sub="مسیر شما از یک گفت‌وگوی ساده با کارشناسان ما شروع می‌شود."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

/* parallax row (server-safe: framer-motion needs client) */
import { ParallaxRow } from "@/components/ParallaxRow";

function ShowcaseRow({
  item,
  i,
}: {
  item: (typeof SHOWCASE)[number];
  i: number;
}) {
  return (
    <ParallaxRow item={item} i={i}>
      <span className="section-tag mb-6">
        <span className="dot" />
        {item.kicker}
      </span>
      <h3 className="display-xl mb-5 text-3xl lg:text-5xl">{item.title}</h3>
      <p className="max-w-lg text-base leading-8 text-mut">{item.desc}</p>
      <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-lineL bg-white px-5 py-3">
        <span className="h-2 w-2 rounded-full bg-[#50B70D] shadow-[0_0_12px_#50B70D]" />
        <span className="text-sm font-bold text-goldD">{item.stat}</span>
      </div>
    </ParallaxRow>
  );
}
