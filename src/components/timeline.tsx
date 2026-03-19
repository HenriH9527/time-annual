"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, animate } from "framer-motion";
import { useTimelineStore } from "@/lib/store";

const START_YEAR = 1990;
const END_YEAR = 2026;
const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const ITEM_WIDTH = 140;

export function Timeline() {
  const { activeYear, setActiveYear } = useTimelineStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);

  useEffect(() => {
    // Initial jump to the end year without animation
    const targetX = -(END_YEAR - START_YEAR) * ITEM_WIDTH;
    x.set(targetX);
  }, []);

  // Update active year based on x position dynamically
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
      stiffness: 300,
      damping: 30,
      mass: 1,
    });
  };

  return (
    <div className="w-[100%] mx-auto relative group">

      {/* Decorative glowing background behind the timeline */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 blur-2xl -z-10 rounded-full" />

      {/* Container with Glassmorphism */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-background/40 backdrop-blur-xl border border-white/10 dark:border-white/5 shadow-2xl py-8">

        {/* Selected Year Display (Large background text or central indicator) */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 -translate-y-1/4 text-[12rem] font-black text-primary/5 pointer-events-none select-none tracking-tighter leading-none z-0">
          {activeYear}
        </div>

        {/* Center Indicator (The line or reticle) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-16 bg-gradient-to-b from-transparent via-primary to-transparent z-0 shadow-[0_0_15px_rgba(var(--primary),0.5)] pointer-events-none"></div>
        <div className="absolute top-[calc(50%+24px)] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)] z-0 pointer-events-none"></div>

        {/* The Draggable Timeline Track */}
        <div
          ref={containerRef}
          className="relative z-10 w-full overflow-hidden touch-none"
        >
          <motion.div
            className="flex items-center w-max"
            style={{
              x,
              paddingLeft: `calc(50% - ${ITEM_WIDTH / 2}px)`,
              paddingRight: `calc(50% - ${ITEM_WIDTH / 2}px)`
            }}
            drag="x"
            dragConstraints={{
              left: -(YEARS.length - 1) * ITEM_WIDTH,
              right: 0
            }}
            dragElastic={0.1}
            dragTransition={{
              power: 0.2,
              timeConstant: 250,
              modifyTarget: (target) => Math.round(target / ITEM_WIDTH) * ITEM_WIDTH
            }}
          >
            {YEARS.map((year) => {
              const isActive = year === activeYear;
              const distance = Math.abs(year - activeYear);
              const isNear = distance <= 2;

              return (
                <div
                  key={year}
                  style={{ width: ITEM_WIDTH }}
                  className="shrink-0 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ease-out group/item select-none"
                  onClick={() => scrollToYear(year)}
                >
                  <span
                    className={cn(
                      "font-playfair font-medium transition-all duration-500",
                      isActive
                        ? "text-4xl md:text-5xl text-primary scale-110 drop-shadow-[0_0_15px_rgba(var(--primary),0.4)]"
                        : isNear
                          ? "text-2xl md:text-3xl text-foreground/70 group-hover/item:text-foreground"
                          : "text-xl text-foreground/30 group-hover/item:text-foreground/50",
                    )}
                  >
                    {year}
                  </span>
                  <div
                    className={cn(
                      "mt-2 rounded-full transition-all duration-500",
                      isActive
                        ? "w-2 h-2 bg-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]"
                        : isNear
                          ? "w-1.5 h-1.5 bg-foreground/40"
                          : "w-1 h-1 bg-foreground/20"
                    )}
                  />
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Information or Action hint for the selected year */}
      <div className="mt-8 flex justify-center opacity-0 animate-in fade-in slide-in-from-top-4 duration-700 delay-300 fill-mode-forwards">
        <div className="px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary shadow-[0_0_20px_rgba(var(--primary),0.1)] backdrop-blur-sm flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          回忆博物馆：{activeYear}年的痕迹
        </div>
      </div>
    </div>
  );
}
