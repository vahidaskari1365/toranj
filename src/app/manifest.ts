import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ترنج | خدمات جامع بازار سرمایه",
    short_name: "ترنج",
    description:
      "صندوق‌های سرمایه‌گذاری، سبدگردانی اختصاصی، بازارگردانی و تامین مالی — تجربه‌ای لوکس و یکپارچه از سرمایه‌گذاری.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    dir: "rtl",
    lang: "fa",
    orientation: "portrait",
    background_color: "#040906",
    theme_color: "#071309",
    categories: ["finance"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "صندوق‌ها", url: "/funds" },
      { name: "خدمات مالی", url: "/services" },
      { name: "دریافت مشاوره", url: "/contact" },
    ],
  };
}
