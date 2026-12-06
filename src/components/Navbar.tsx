"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // every page opens with a dark/green band → light text while not scrolled
  const overDark = !scrolled;

  return (
    <>
      <motion.div
        className="fixed top-0 right-0 left-0 z-[120] h-[2.5px] origin-right bg-gradient-to-l from-[#50B70D] via-[#33B44A] to-[#E3C57C]"
        style={{ scaleX: progress }}
      />

      <header className="fixed top-4 right-0 left-0 z-[110] flex justify-center px-4">
        <nav
          className={`flex w-full max-w-6xl items-center justify-between gap-6 rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled
              ? "glass-l"
              : overDark
                ? "border border-transparent bg-transparent"
                : "border border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={overDark ? "/images/logo-hero.svg" : "/images/logo.svg"}
              alt="ترنج — خدمات جامع بازار سرمایه"
              className="h-9 w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const active =
                n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`group relative block rounded-xl px-3.5 py-2 text-sm transition-colors ${
                      overDark
                        ? active
                          ? "text-[#7ee02c]"
                          : "text-[#a7bfae] hover:text-[#eef4ef]"
                        : active
                          ? "font-semibold text-brand"
                          : "text-mut hover:text-inkd"
                    }`}
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#50B70D] transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-75"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group relative hidden overflow-hidden rounded-xl bg-gradient-to-l from-[#357f09] to-[#2ba53b] px-5 py-2.5 text-sm font-bold text-[#f4fff0] shadow-[0_8px_28px_-8px_rgba(63,154,10,0.6)] transition-transform hover:scale-[1.03] md:inline-flex"
            >
              <span className="relative z-10">دریافت مشاوره</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>

            <button
              onClick={() => setOpen(true)}
              aria-label="منو"
              className={`grid h-10 w-10 place-items-center rounded-xl border lg:hidden ${
                overDark
                  ? "border-[rgba(140,220,160,0.26)] bg-white/5"
                  : "border-lineL bg-white"
              }`}
            >
              <span className="space-y-1.5">
                <span
                  className={`block h-0.5 w-5 rounded ${overDark ? "bg-[#eef4ef]" : "bg-inkd"}`}
                />
                <span
                  className={`ml-auto block h-0.5 w-3.5 rounded bg-[#50B70D]`}
                />
                <span
                  className={`block h-0.5 w-5 rounded ${overDark ? "bg-[#eef4ef]" : "bg-inkd"}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[130] bg-[#040906]/[0.97] backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="aurora aurora-green"
              style={{ width: 420, height: 420, top: "10%", right: "-8%" }}
            />
            <button
              onClick={() => setOpen(false)}
              aria-label="بستن"
              className="absolute top-6 left-6 grid h-11 w-11 place-items-center rounded-xl border border-[rgba(140,220,160,0.26)] text-xl text-[#eef4ef]"
            >
              ✕
            </button>
            <div className="flex h-full flex-col justify-center gap-1 px-10">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={n.href}
                    className="group flex items-baseline gap-4 border-b border-white/5 py-4"
                  >
                    <span className="text-xs text-[#50B70D] tabular">
                      ۰{i + 1}
                    </span>
                    <span className="text-2xl font-bold text-[#eef4ef] transition-colors group-hover:text-[#7ee02c]">
                      {n.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#357f09] to-[#2ba53b] px-6 py-3 font-bold text-[#f4fff0]"
                >
                  دریافت مشاوره سرمایه‌گذاری
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
