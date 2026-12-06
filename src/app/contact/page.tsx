import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/PageBits";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "تماس با ترنج | مشاوره سرمایه‌گذاری",
  description:
    "راه‌های ارتباط با مشاور سرمایه‌گذاری ترنج: تلفن ۰۲۱-۹۱۳۲۱۲۰۰، ایمیل info@toranjcapital.com، آدرس تهران، بلوار نلسون ماندلا، خیابان گلفام، پلاک ۳۸.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "تماس با ترنج",
    url: "https://toranjcapital.com/contact",
    mainEntity: {
      "@type": "FinancialService",
      name: "مشاور سرمایه‌گذاری ترنج",
      telephone: "+98-21-91321200",
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "بلوار نلسون ماندلا، خیابان گلفام، پلاک ۳۸",
        addressLocality: "تهران",
        postalCode: "1915673933",
        addressCountry: "IR",
      },
    },
  };

  return (
    <>
      <main>
        <PageHero
          crumb="تماس با ما"
          tag="راه‌های ارتباطی"
          title="گفت‌وگو با تیم ترنج"
          sub="برای مشاوره یا راهنمایی سرمایه‌گذاری، از هر مسیری که راحت‌تر هستید با کارشناسان ما در ارتباط باشید."
        />

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-8 lg:grid-cols-5">
              {/* info cards */}
              <Reveal className="lg:col-span-2">
                <div className="grid gap-4">
                  <a href="tel:02191321200" className="card-l group flex items-center gap-5 p-6">
                    <span className="tile-icon grid h-13 w-13 min-h-[52px] min-w-[52px] place-items-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <div className="mb-1 text-[11px] tracking-wider text-faint">
                        تماس مستقیم
                      </div>
                      <div className="font-extrabold text-inkd tabular group-hover:text-brand transition-colors">
                        {CONTACT.phones.join(" | ")}
                      </div>
                    </div>
                  </a>

                  <a href={`mailto:${CONTACT.email}`} className="card-l group flex items-center gap-5 p-6">
                    <span className="tile-icon grid min-h-[52px] min-w-[52px] place-items-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" />
                        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <div className="mb-1 text-[11px] tracking-wider text-faint">
                        ایمیل ترنج
                      </div>
                      <div dir="ltr" className="text-right font-bold text-inkd group-hover:text-brand transition-colors">
                        {CONTACT.email}
                      </div>
                    </div>
                  </a>

                  <div className="card-l flex items-start gap-5 p-6">
                    <span className="tile-icon grid min-h-[52px] min-w-[52px] place-items-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" stroke="currentColor" strokeWidth="1.7" />
                        <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.7" />
                      </svg>
                    </span>
                    <div>
                      <div className="mb-1 text-[11px] tracking-wider text-faint">
                        آدرس ما
                      </div>
                      <div className="text-sm font-bold leading-7 text-inkd">
                        {CONTACT.address}
                      </div>
                      <div className="mt-1 text-[12px] text-faint tabular">
                        کدپستی: {CONTACT.postal}
                      </div>
                    </div>
                  </div>

                  <div className="card-l p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#50B70D] anim-pulse-glow" />
                      <span className="text-sm font-bold text-inkd">
                        پشتیبانی آنلاین
                      </span>
                    </div>
                    <p className="text-[13px] leading-7 text-mut">
                      روزهای کاری از ساعت ۸:۳۰ تا ۱۷:۰۰ پاسخ‌گوی شما هستیم.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* form */}
              <Reveal className="lg:col-span-3" delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
