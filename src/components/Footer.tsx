"use client";

import Link from "next/link";
import { FOOTER_LINKS, USEFUL_LINKS, CONTACT } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#040906] pt-16 pb-8 text-[#a7bfae]">
      <div
        className="aurora aurora-emerald"
        style={{ width: 480, height: 480, top: "-30%", right: "-10%" }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-hero.svg" alt="ترنج" className="mb-5 h-11 w-auto" />
            <p className="mb-6 max-w-xs text-[13px] leading-7">
              شرکت مشاور سرمایه‌گذاری ترنج — از تامین مالی تا بازار؛ طیف کامل
              خدمات بازار سرمایه با نگاهی متفاوت، شفاف و حرفه‌ای.
            </p>
            <div className="mb-6 space-y-1.5 text-[13px]">
              <p>
                <span className="text-[#6f8a79]">تلفن: </span>
                {CONTACT.phones.join(" | ")}
              </p>
              <p dir="ltr" className="text-right">
                <span className="text-[#6f8a79]">ایمیل: </span>
                {CONTACT.email}
              </p>
              <p>{CONTACT.address}</p>
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-bold text-[#eef4ef]">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13px] transition-colors hover:text-[#7ee02c]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* useful external links — SEO */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[rgba(140,220,160,0.1)] pt-6">
          <span className="text-[12px] font-semibold text-[#eef4ef]">
            لینک‌های مفید:
          </span>
          {USEFUL_LINKS.map((u) => (
            <a
              key={u.label}
              href={u.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] transition-colors hover:text-[#7ee02c]"
            >
              {u.label}
            </a>
          ))}
        </div>

        <div className="hairline-green my-7" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#6f8a79]">
          <span>
            تمامی حقوق مادی و معنوی متعلق به شرکت مشاور سرمایه‌گذاری ترنج است.
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#50B70D] anim-pulse-glow" />
            سرمایه‌گذاری در بازار سرمایه با ریسک همراه است
          </span>
        </div>
      </div>
    </footer>
  );
}
