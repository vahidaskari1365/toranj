import type { Metadata, Viewport } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import PwaRegister from "@/components/PwaRegister";

const SITE = "https://toranjcapital.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "ترنج | خدمات جامع بازار سرمایه — صندوق‌ها، سبدگردانی و تامین مالی",
    template: "%s | ترنج",
  },
  description:
    "ترنج؛ نهاد مالی جامع بازار سرمایه: ۱۱ صندوق سرمایه‌گذاری، سبدگردانی اختصاصی، بازارگردانی، تامین مالی و سرمایه‌گذاری جسورانه با بیش از ۱ میلیون سرمایه‌گذار.",
  keywords: [
    "ترنج",
    "صندوق سرمایه‌گذاری",
    "سبدگردانی اختصاصی",
    "بازارگردانی",
    "تامین مالی",
    "سرمایه‌گذاری جسورانه",
    "صندوق طلا رز ترنج",
    "صندوق درآمد ثابت افران",
    "بورس ایران",
    "آموزش بورس",
  ],
  authors: [{ name: "Toranj Capital" }],
  creator: "Toranj Capital",
  publisher: "شرکت مشاور سرمایه‌گذاری ترنج",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE,
    siteName: "ترنج | Toranj Capital",
    title: "ترنج | خدمات جامع بازار سرمایه",
    description:
      "از تامین مالی تا بازار؛ صندوق‌ها، سبدگردانی اختصاصی، بازارگردانی و تامین مالی — در یک تجربه لوکس و یکپارچه.",
    images: [{ url: "/images/card-funds-feature.jpg", width: 1200, height: 630, alt: "ترنج" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ترنج | خدمات جامع بازار سرمایه",
    description: "صندوق‌های سرمایه‌گذاری، سبدگردانی، بازارگردانی و تامین مالی ترنج",
    images: ["/images/card-funds-feature.jpg"],
  },
  icons: {
    icon: [
      { url: "/images/logo-sm.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-180.png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ترنج",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071309",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "مشاور سرمایه‌گذاری ترنج",
  alternateName: "Toranj Capital",
  url: SITE,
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
  description:
    "طیف متنوعی از خدمات بازار سرمایه شامل صندوق‌های سرمایه‌گذاری، سبدگردانی اختصاصی، بازارگردانی، تامین مالی و سرمایه‌گذاری جسورانه.",
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/PeydaWeb-Regular-9a913522.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PeydaWeb-Bold-d5c0a220.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PeydaWeb-Black-87d38e4c.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-paper text-inkd antialiased">
        <Cursor />
        <Navbar />
        {children}
        <Footer />
        <BottomNav />
        <PwaRegister />
      </body>
    </html>
  );
}
