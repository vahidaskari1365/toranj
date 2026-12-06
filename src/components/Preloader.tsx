"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const fa = (n: number) =>
  n.toLocaleString("en-US").replace(/\d/g, (d) => DIGITS[+d]);

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 22 + 12;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        setTimeout(() => {
          setDone(true);
          document.documentElement.classList.add("loaded");
        }, 150);
      }
      setProgress(Math.floor(p));
    }, 70);
    return () => clearInterval(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#040906]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="aurora aurora-green"
            style={{ width: 480, height: 480, top: "30%", left: "32%" }}
          />
          {/* spinning ring mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mb-8"
          >
            <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
              <defs>
                <linearGradient id="pl-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#50B70D" />
                  <stop offset="1" stopColor="#33B44A" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="50"
                cy="52"
                r="34"
                stroke="url(#pl-g)"
                strokeWidth="9"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: progress / 100, rotate: -90 }}
                style={{ transformOrigin: "50px 52px" }}
                transition={{ duration: 0.3 }}
                opacity="0.95"
              />
              <circle
                cx="50"
                cy="52"
                r="34"
                stroke="rgba(140,200,150,0.12)"
                strokeWidth="9"
              />
              <circle cx="74" cy="14" r="8" fill="url(#pl-g)" />
            </svg>
          </motion.div>

          <div className="text-4xl font-black text-gradient-brand tabular mb-2">
            {fa(progress)}٪
          </div>
          <p className="text-xs tracking-[0.35em] text-[#a7bfae]">
            TORANJ CAPITAL
          </p>

          <motion.div
            className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-l from-[#50B70D] to-[#33B44A]"
            style={{ width: `${progress}%` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
