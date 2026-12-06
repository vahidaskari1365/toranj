import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import FundsGrid from "@/components/FundsGrid";
import { CtaBand, PageHero, RiskGuide } from "@/components/PageBits";
import { FUNDS, RISK_GUIDE } from "@/lib/data";

export const metadata: Metadata = {
  title: "صندوق‌های سرمایه‌گذاری ترنج | از درآمد ثابت تا اهرمی و ارزی",
  description:
    "۱۱ صندوق سرمایه‌گذاری ترنج را بر اساس سطح ریسک‌پذیری خود انتخاب کنید: سهامی سرو و انار، درآمد ثابت افران و ترنج، طلای رز ترنج، نقره یاس، مختلط زیتون، فراصندوق تمشک، اهرمی نارنج، جسورانه سرو و صندوق ارزی.",
  alternates: { canonical: "/funds" },
};

export default function FundsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "صندوق‌های سرمایه‌گذاری ترنج",
    itemListElement: FUNDS.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.name,
      url: `https://toranjcapital.com/funds/${f.slug}`,
    })),
  };

  return (
    <>
      <main>
        <PageHero
          crumb="صندوق‌ها"
          tag="۱۱ صندوق فعال"
          title="صندوق‌های سرمایه‌گذاری ترنج"
          sub="ترنج برای هر میزان دارایی و هر سطح ریسک‌پذیری، یک راهکار سرمایه‌گذاری دارد. صندوق‌ها را بر اساس دسته‌بندی جست‌وجو کنید یا از راهنمای ریسک، مناسب‌ترین گزینه را پیدا کنید."
        />

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <FundsGrid />
            </Reveal>
          </div>
        </section>

        {/* risk guide — GREEN education band */}
        <section className="sec-green py-16 lg:py-20">
          <div
            className="aurora aurora-green anim-aurora"
            style={{ width: 540, height: 540, top: "-30%", right: "12%" }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-10 max-w-2xl">
              <span className="tag-g mb-5">
                <span className="dot" />
                آموزش سرمایه‌گذاری
              </span>
              <h2 className="display-xl text-2xl text-[#f2f7f2] lg:text-4xl">
                اول ریسک را بشناس، بعد <span className="text-gradient-brand-l">سرمایه</span> بگذار
              </h2>
              <p className="g-mut mt-4 text-sm leading-8">
                هر صندوق با یک سطح ریسک مشخص معرفی می‌شود؛ با این راهنما، انتظارات
                خود را با رفتار سرمایه‌گذاری هم‌تراز کنید.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <RiskGuide items={RISK_GUIDE} />
            </Reveal>
          </div>
        </section>

        <CtaBand
          title="نمی‌دانید کدام صندوق برای شماست؟"
          sub="با کارشناسان ترنج صحبت کنید؛ بر اساس افق سرمایه‌گذاری و روحیه ریسک شما، مناسب‌ترین راهکار پیشنهاد می‌شود."
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
