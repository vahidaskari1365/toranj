"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

export function ParallaxRow({
  item,
  i,
  children,
}: {
  item: { image: string; title: string };
  i: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const reverse = i % 2 === 1;

  return (
    <div
      ref={ref}
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i > 0 ? "mt-24 lg:mt-36" : ""}`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <Reveal>{children}</Reveal>
      </div>

      <Reveal className={reverse ? "lg:order-1" : ""} y={60}>
        <motion.div
          className="group relative overflow-hidden rounded-[2rem] border border-lineL shadow-[0_40px_100px_-50px_rgba(20,50,30,0.6)]"
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            style={{ y: yImg }}
            className="relative h-[300px] scale-[1.18] lg:h-[400px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#040906]/55 via-transparent to-transparent" />
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden">
            <span className="absolute inset-x-[-30%] h-[60%] -translate-y-full bg-gradient-to-b from-transparent via-white/10 to-transparent transition-transform duration-[1600ms] group-hover:[animation:shimmerY_1.6s_ease-in-out]" />
          </span>
          <div className="absolute bottom-5 right-6 left-6 flex items-center justify-between">
            <span className="text-xs tracking-[0.25em] text-white/75">
              TORANJ — {`۰${i + 1}`}
            </span>
            <span className="hairline-gold w-24" />
          </div>
        </motion.div>
      </Reveal>
    </div>
  );
}
