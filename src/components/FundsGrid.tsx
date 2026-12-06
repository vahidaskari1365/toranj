"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FundCard } from "./PageBits";
import { FUNDS, FUND_FILTERS } from "@/lib/data";

export default function FundsGrid() {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () => (filter === "all" ? FUNDS : FUNDS.filter((f) => f.type === filter)),
    [filter]
  );

  return (
    <>
      <div className="mb-12 flex justify-center">
        <div className="flex flex-wrap justify-center gap-1.5 rounded-3xl border border-lineL bg-white p-2 shadow-[0_10px_36px_-18px_rgba(29,90,42,0.35)]">
          {FUND_FILTERS.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`rounded-2xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                filter === t.id
                  ? "bg-gradient-to-l from-[#357f09] to-[#2ba53b] text-[#f4fff0] shadow-[0_8px_24px_-8px_rgba(63,154,10,0.7)]"
                  : "text-mut hover:bg-[rgba(80,183,13,0.08)] hover:text-inkd"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((f, i) => (
            <motion.div
              key={f.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{ duration: 0.45, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              <FundCard f={f} i={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
