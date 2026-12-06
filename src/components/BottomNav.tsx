"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  {
    href: "/",
    label: "خانه",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 10.2 12 3.5l8 6.7V20a1 1 0 0 1-1 1h-4.6v-5.4h-4.8V21H5a1 1 0 0 1-1-1v-9.8Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/funds",
    label: "صندوق‌ها",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3a9 9 0 1 0 9 9h-9V3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 3.8A9 9 0 0 1 20.2 8.5H15.5V3.8Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/services",
    label: "خدمات",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <rect x="3.2" y="7.2" width="17.6" height="13" rx="2.6" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M9 7V5.4A1.4 1.4 0 0 1 10.4 4h3.2A1.4 1.4 0 0 1 15 5.4V7m-9 5.4h12"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    href: "/blog",
    label: "آموزش",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5V19a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M4 16.5c.6-.4 1.5-.5 2.5-.5H20M8.4 8h7.2M8.4 11.2h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "مشاوره",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      {/* in-flow spacer so the fixed bar never covers the footer */}
      <div aria-hidden className="h-[calc(78px+env(safe-area-inset-bottom))] lg:hidden" />
      <nav
        aria-label="منوی اصلی موبایل"
        className="bottombar lg:hidden"
      >
        <ul className="flex items-stretch">
          {TABS.map((t) => {
            const active =
              t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
            return (
              <li key={t.href} className="flex-1">
                <Link
                  href={t.href}
                  aria-current={active ? "page" : undefined}
                  className={`tabbtn ${active ? "active" : ""}`}
                >
                  <span className="relative">
                    {t.icon}
                    {active && (
                      <span className="absolute -top-1 right-1/2 h-1 w-1 translate-x-1/2 rounded-full bg-white/90 shadow-[0_0_8px_#fff]" />
                    )}
                  </span>
                  <span className="font-semibold">{t.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
