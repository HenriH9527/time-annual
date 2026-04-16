"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTimelineStore } from "@/lib/store";

const START_YEAR = 1990;
const END_YEAR   = 2026;
const YEARS      = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const ITEM_W     = 108;

export function Timeline() {
  const { activeYear, setActiveYear } = useTimelineStore();
  const x = useMotionValue(0);
  const isDraggingRef = useRef(false);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const lastAppliedYearRef = useRef<number | null>(null);
  const suppressClickUntilRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const stopAnimation = () => {
    animationRef.current?.stop();
    animationRef.current = null;
  };

  const offsetForYear = (year: number) => -(year - START_YEAR) * ITEM_W;

  const snapToYear = useCallback((year: number) => {
    stopAnimation();
    lastAppliedYearRef.current = year;
    setActiveYear(year);
    animationRef.current = animate(x, offsetForYear(year), {
      type: "spring",
      stiffness: isCoarsePointer ? 430 : 470,
      damping: isCoarsePointer ? 40 : 42,
      mass: isCoarsePointer ? 0.92 : 0.86,
      restDelta: 0.2,
    });
  }, [isCoarsePointer, setActiveYear, x]);

  useEffect(() => {
    if (lastAppliedYearRef.current !== null) {
      return;
    }
    const initialOffset = offsetForYear(activeYear);
    x.set(initialOffset);
    lastAppliedYearRef.current = activeYear;
  }, [activeYear, x]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: coarse)");
    const updatePointer = () => setIsCoarsePointer(mediaQuery.matches);

    updatePointer();
    mediaQuery.addEventListener("change", updatePointer);

    return () => mediaQuery.removeEventListener("change", updatePointer);
  }, []);

  useEffect(() => {
    const unsub = x.on("change", (val) => {
      const idx = Math.round(-val / ITEM_W);
      const clamped = Math.max(0, Math.min(YEARS.length - 1, idx));
      const derived = YEARS[clamped];
      if (derived !== lastAppliedYearRef.current) {
        lastAppliedYearRef.current = derived;
        setActiveYear(derived);
      }
    });
    return unsub;
  }, [x, setActiveYear]);

  useEffect(() => {
    if (isDraggingRef.current || activeYear === lastAppliedYearRef.current) {
      return;
    }

    snapToYear(activeYear);
  }, [activeYear, isCoarsePointer, snapToYear, x]);

  return (
    <div className="w-full relative select-none">
      <div
        className="absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ color: "var(--fog)", fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.18em" }}
      >
        DRAG THROUGH THE YEARS
      </div>

      <div className="sep-line" />

      <div
        className="relative overflow-hidden touch-none"
        style={{ cursor: isDragging ? "grabbing" : "grab", touchAction: "pan-y" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-16 w-[116px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, var(--gold-halo) 0%, rgba(232,160,69,0.10) 34%, transparent 72%)",
            filter: "blur(6px)",
          }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-2 bottom-2 z-20 w-px -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(232,160,69,0.6) 18%, rgba(232,160,69,0.95) 50%, rgba(232,160,69,0.6) 82%, transparent)",
            boxShadow: "0 0 18px rgba(232,160,69,0.35)",
          }}
        />
        <div
          className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--void), transparent)" }}
        />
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
          dragElastic={isCoarsePointer ? 0.065 : 0.028}
          dragDirectionLock
          dragMomentum
          onDragStart={() => {
            isDraggingRef.current = true;
            setIsDragging(true);
            stopAnimation();
          }}
          onDragEnd={(_, info) => {
            isDraggingRef.current = false;
            setIsDragging(false);
            suppressClickUntilRef.current = Date.now() + 140;
            const velocityWeight = isCoarsePointer ? 0.24 : 0.18;
            const projected = x.get() + info.velocity.x * velocityWeight;
            const snapped = Math.round(projected / ITEM_W) * ITEM_W;
            const clamped = Math.max(-(YEARS.length - 1) * ITEM_W, Math.min(0, snapped));
            const year = YEARS[Math.round(-clamped / ITEM_W)];
            snapToYear(year);
          }}
          dragTransition={{
            power: isCoarsePointer ? 0.18 : 0.12,
            timeConstant: isCoarsePointer ? 220 : 170,
            modifyTarget: (target) => {
              const snapped = Math.round(target / ITEM_W) * ITEM_W;
              return Math.max(-(YEARS.length - 1) * ITEM_W, Math.min(0, snapped));
            },
          }}
        >
          {YEARS.map((year) => {
            const isActive = year === activeYear;
            const dist     = Math.abs(year - activeYear);
            const opacity  = isActive ? 1 : Math.max(0.12, 1 - dist * 0.16);
            const scale = isActive ? 1.16 : Math.max(0.88, 1 - dist * 0.04);

            return (
              <div
                key={year}
                style={{ width: ITEM_W }}
                className="shrink-0 flex flex-col items-center py-4 pt-5 cursor-pointer group/yr"
                onClick={() => {
                  if (!isDraggingRef.current && Date.now() > suppressClickUntilRef.current) {
                    snapToYear(year);
                  }
                }}
              >
                <motion.div
                  animate={{
                    scaleY: isActive ? 1.15 : 0.05,
                    opacity: isActive ? 1 : 0.18,
                    height: isActive ? 16 : 10,
                  }}
                  transition={{ type: "spring", stiffness: 520, damping: 30, mass: 0.7 }}
                  className="mb-2 w-px h-3 origin-top"
                  style={{ background: "var(--gold)", boxShadow: "var(--gold-glow)" }}
                />

                <motion.span
                  className={cn("block", isActive ? "" : "group-hover/yr:opacity-80")}
                  animate={{
                    scale,
                    y: isActive ? -1 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.72 }}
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
                </motion.span>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="relative sep-line">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full anim-glow"
          style={{ background: "var(--gold)" }}
        />
      </div>
    </div>
  );
}
