"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTimelineStore } from "@/lib/store";

const START_YEAR = 1990;
const END_YEAR   = 2026;
const YEARS      = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const ITEM_W     = 108;

export function Timeline() {
  const { activeYear, setActiveYear } = useTimelineStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Snap to current year on mount
  useEffect(() => {
    x.set(-(END_YEAR - START_YEAR) * ITEM_W);
  }, []);

  // Derive active year from scroll position
  useEffect(() => {
    const unsub = x.on("change", (val) => {
      const idx     = Math.round(-val / ITEM_W);
      const clamped = Math.max(0, Math.min(YEARS.length - 1, idx));
      const derived = YEARS[clamped];
      if (derived !== activeYear) setActiveYear(derived);
    });
    return unsub;
  }, [activeYear, x, setActiveYear]);

  const scrollTo = (year: number) => {
    animate(x, -(year - START_YEAR) * ITEM_W, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      mass: 0.9,
    });
  };

  return (
    <div className="w-full relative select-none">

      {/* ── Drag hint ── */}
      <div
        className="absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ color: "var(--fog)", fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.18em" }}
      >
        DRAG · NAVIGATE
      </div>

      {/* ── Top edge ── */}
      <div className="sep-line" />

      {/* ── Track ── */}
      <div
        ref={containerRef}
        className="relative overflow-hidden touch-none"
        style={{ cursor: "grab" }}
      >
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--void), transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--void), transparent)" }}
        />

        <motion.div
          className="flex items-end w-max"
          style={{
            x,
            paddingLeft:  `calc(50% - ${ITEM_W / 2}px)`,
            paddingRight: `calc(50% - ${ITEM_W / 2}px)`,
          }}
          drag="x"
          dragConstraints={{ left: -(YEARS.length - 1) * ITEM_W, right: 0 }}
          dragElastic={0.06}
          dragTransition={{
            power: 0.18,
            timeConstant: 210,
            modifyTarget: (t) => Math.round(t / ITEM_W) * ITEM_W,
          }}
        >
          {YEARS.map((year) => {
            const isActive = year === activeYear;
            const dist     = Math.abs(year - activeYear);
            const opacity  = isActive ? 1 : Math.max(0.12, 1 - dist * 0.16);

            return (
              <div
                key={year}
                style={{ width: ITEM_W }}
                className="shrink-0 flex flex-col items-center py-4 pt-5 cursor-pointer group/yr"
                onClick={() => scrollTo(year)}
              >
                {/* Tick above */}
                <motion.div
                  animate={{ scaleY: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className="mb-2 w-px h-3 origin-top"
                  style={{ background: "var(--gold)", boxShadow: "var(--gold-glow)" }}
                />

                {/* Year label */}
                <span
                  className={cn(
                    "transition-all duration-300 block",
                    isActive ? "" : "group-hover/yr:opacity-80"
                  )}
                  style={{
                    opacity,
                    fontFamily: "var(--font-mono)",
                    fontSize: isActive ? 15 : 13,
                    fontWeight: isActive ? 500 : 400,
                    letterSpacing: "0.08em",
                    color: isActive ? "var(--gold)" : "var(--smoke)",
                    textShadow: isActive ? "var(--gold-text)" : "none",
                  }}
                >
                  {year}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* ── Bottom edge — golden center pip ── */}
      <div className="relative sep-line">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full anim-glow"
          style={{ background: "var(--gold)" }}
        />
      </div>
    </div>
  );
}
