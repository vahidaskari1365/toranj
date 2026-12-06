"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";
import { STATS } from "@/lib/data";

const FA = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const faNum = (n: number, grouped = true) => {
  const s = grouped ? n.toLocaleString("en-US") : String(n);
  return s.replace(/\d/g, (d) => FA[+d]);
};

function Ticker({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const D = 2100;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / D, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular">
      {faNum(val)}
    </span>
  );
}

const ICONS = [
  "M3 13h4v7H3v-7Zm7-6h4v13h-4V7Zm7-5h4v18h-4V2Z", // growth bars
  "M3.2 7.2h17.6v13a1 1 0 0 1-1 1H4.2a1 1 0 0 1-1-1v-13ZM9 7V5.4A1.4 1.4 0 0 1 10.4 4h3.2A1.4 1.4 0 0 1 15 5.4V7", // portfolio case
  "M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm-8 9a8.9 8.9 0 0 1 8 0M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", // investors
  "M12 3a9 9 0 1 0 9 9h-9V3Zm2-1v9h9a9 9 0 0 0-9-9Z", // funds pie
];

export default function Stats() {
  return (
    <section className="sec-green relative overflow-hidden">
      <div
        className="aurora aurora-green anim-aurora"
        style={{ width: 560, height: 560, top: "-40%", left: "10%" }}
      />
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <Reveal className="mb-10 text-center">
          <span className="tag-g">
            <span className="dot" />
            ترنج در یک نگاه
          </span>
          <h2 className="display-xl mt-5 text-3xl text-[#f2f7f2] lg:text-5xl">
            اعدادی که از <span className="text-gradient-brand-l">اعتماد شما</span>{" "}
            می‌گویند
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {STATS.map((s, i) => (
            <Reveal key={s.sub} delay={i * 0.08} className="h-full">
              <div className="card-g spot-card group relative h-full px-4 py-7 text-center lg:px-6">
                <span className="tile-icon tile-icon-g mx-auto mb-4 grid h-11 w-11 place-items-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d={ICONS[i]}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <div className="mb-1.5 text-3xl font-black text-gradient-brand-l tabular lg:text-[2.6rem] lg:leading-[1.15]">
                  <Ticker target={s.value} />
                  {s.suffix && <span className="text-[#e3c57c]">{s.suffix}</span>}
                </div>
                <div className="text-sm font-bold text-[#f2f7f2]">{s.label}</div>
                <div className="g-faint mt-1 text-[11px]">{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
