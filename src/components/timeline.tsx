"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, animate } from "framer-motion";
import { useTimelineStore } from "@/lib/store";

const START_YEAR = 1990;
const END_YEAR = 2026;
const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const ITEM_WIDTH = 120;

export function Timeline() {
  const { activeYear, setActiveYear } = useTimelineStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  useEffect(() => {
    const targetX = -(END_YEAR - START_YEAR) * ITEM_WIDTH;
    x.set(targetX);
  }, []);

  useEffect(() => {
    const unsubscribe = x.on("change", (latestX) => {
      const itemIndex = Math.round(-latestX / ITEM_WIDTH);
      const clampedIndex = Math.max(0, Math.min(YEARS.length - 1, itemIndex));
      const derivedYear = YEARS[clampedIndex];
      if (derivedYear !== activeYear) {
        setActiveYear(derivedYear);
      }
    });
    return () => unsubscribe();
  }, [activeYear, x, setActiveYear]);

  const scrollToYear = (year: number) => {
    const index = year - START_YEAR;
    const targetX = -index * ITEM_WIDTH;
    animate(x, targetX, {
      type: "spring",
      stiffness: 280,
      damping: 28,
      mass: 1,
    });
  };

  return (
    <div className="w-full mx-auto relative">
      {/* Subtle DRAG HINT — fades in on first render */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.25em] text-foreground/25 font-mono select-none pointer-events-none">
        drag to navigate
      </div>

      {/* Timeline rail — pure, no glass panel */}
      <div className="relative">
        {/* Top divider */}
        <div className="w-full h-px bg-border/60" />

        {/* The Draggable Track */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden touch-none"
        >
          {/* Left/right edge fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex items-end w-max"
            style={{
              x,
              paddingLeft: `calc(50% - ${ITEM_WIDTH / 2}px)`,
              paddingRight: `calc(50% - ${ITEM_WIDTH / 2}px)`,
            }}
            drag="x"
            dragConstraints={{
              left: -(YEARS.length - 1) * ITEM_WIDTH,
              right: 0,
            }}
            dragElastic={0.08}
            dragTransition={{
              power: 0.2,
              timeConstant: 220,
              modifyTarget: (target) => Math.round(target / ITEM_WIDTH) * ITEM_WIDTH,
            }}
          >
            {YEARS.map((year) => {
              const isActive = year === activeYear;
              const distance = Math.abs(year - activeYear);
              const opacity = isActive ? 1 : Math.max(0.15, 1 - distance * 0.18);

              return (
                <div
                  key={year}
                  style={{ width: ITEM_WIDTH }}
                  className="shrink-0 flex flex-col items-center pb-4 pt-5 cursor-pointer select-none group/yr"
                  onClick={() => scrollToYear(year)}
                >
                  <span
                    className={cn(
                      "font-mono text-sm tracking-widest transition-all duration-400 block",
                      isActive
                        ? "text-primary font-semibold text-base"
                        : "text-foreground/60 group-hover/yr:text-foreground/90 font-normal"
                    )}
                    style={{ opacity }}
                  >
                    {year}
                  </span>

                  {/* Active tick mark */}
                  <motion.div
                    animate={{
                      scaleY: isActive ? 1 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="mt-2 w-px h-3 bg-primary origin-bottom"
                  />
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom divider — with golden center pip */}
        <div className="relative w-full h-px bg-border/60">
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(163,124,75,0.6)]" />
        </div>
      </div>
    </div>
  );
}
