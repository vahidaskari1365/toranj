import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { FAQS } from "@/lib/data";

export const metadata: Metadata = {
  title: "ترنج | خدمات جامع بازار سرمایه — صندوق‌ها، سبدگردانی و تامین مالی",
  description:
    "ترنج؛ نهاد مالی جامع بازار سرمایه: ۱۱ صندوق سرمایه‌گذاری (سهامی، درآمد ثابت، طلا، نقره، مختلط، اهرمی و ارزی)، سبدگردانی اختصاصی، بازارگردانی، تامین مالی و سرمایه‌گذاری جسورانه با بیش از ۱ میلیون سرمایه‌گذار.",
  alternates: { canonical: "/" },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      name: "مشاور سرمایه‌گذاری ترنج",
      alternateName: "Toranj Capital",
      url: "https://toranjcapital.com/",
      email: "info@toranjcapital.com",
      telephone: "+98-21-91321200",
      address: {
        "@type": "PostalAddress",
        streetAddress: "بلوار نلسون ماندلا، خیابان گلفام، پلاک ۳۸",
        addressLocality: "تهران",
        postalCode: "1915673933",
        addressCountry: "IR",
      },
      areaServed: "IR",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <HomeClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
    </>
  );
}
