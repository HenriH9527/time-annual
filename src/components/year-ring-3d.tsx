"use client";

import { useMemo } from "react";

interface YearRing3DProps {
  year: number;
  startYear?: number;
  endYear?: number;
}

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

export function YearRing3D({ year, startYear = 1990, endYear = 2026 }: YearRing3DProps) {
  const now = new Date();
  const currentYear = now.getFullYear();

  const yearProgress = useMemo(() => {
    if (year < currentYear) return 1;
    if (year > currentYear) return 0;
    const daysInYear = isLeapYear(year) ? 366 : 365;
    const dayOfYear = getDayOfYear(now);
    return dayOfYear / daysInYear;
  }, [year, currentYear]);

  const decadeProgress = useMemo(() => {
    return Math.min(1, Math.max(0, (year - startYear) / (endYear - startYear)));
  }, [year, startYear, endYear]);

  // SVG ring dimensions
  const SIZE = 280;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const OUTER_R = 118;
  const INNER_R = 88;
  const TICK_R_OUT = 124;
  const TICK_R_IN_MAJOR = 116;
  const TICK_R_IN_MINOR = 119;

  // Arc path helper (SVG arc from -90deg)
  function arcPath(r: number, progress: number, cx: number, cy: number): string {
    if (progress <= 0) return "";
    if (progress >= 1) {
      // Full circle as two arcs
      return [
        `M ${cx} ${cy - r}`,
        `A ${r} ${r} 0 0 1 ${cx} ${cy + r}`,
        `A ${r} ${r} 0 0 1 ${cx} ${cy - r}`,
        "Z",
      ].join(" ");
    }
    const angle = progress * 2 * Math.PI - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const largeArc = progress > 0.5 ? 1 : 0;
    return [
      `M ${cx} ${cy - r}`,
      `A ${r} ${r} 0 ${largeArc} 1 ${x.toFixed(3)} ${y.toFixed(3)}`,
    ].join(" ");
  }

  // Ring stroke path (annular sector)
  function ringStrokePath(r: number, progress: number, cx: number, cy: number) {
    if (progress <= 0) return { d: "", endX: cx, endY: cy - r };
    const angle = progress * 2 * Math.PI - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const largeArc = progress > 0.5 ? 1 : 0;
    const d = [
      `M ${cx} ${cy - r}`,
      `A ${r} ${r} 0 ${largeArc} 1 ${x.toFixed(3)} ${y.toFixed(3)}`,
    ].join(" ");
    return { d, endX: x, endY: y };
  }

  const yearRing = ringStrokePath(OUTER_R - 8, yearProgress, CX, CY);
  const decadeRing = ringStrokePath(INNER_R - 6, decadeProgress, CX, CY);

  // Month tick marks (12)
  const monthTicks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
    const x1 = CX + TICK_R_IN_MAJOR * Math.cos(angle);
    const y1 = CY + TICK_R_IN_MAJOR * Math.sin(angle);
    const x2 = CX + TICK_R_OUT * Math.cos(angle);
    const y2 = CY + TICK_R_OUT * Math.sin(angle);
    return { x1, y1, x2, y2 };
  });

  // Minor ticks (60)
  const minorTicks = Array.from({ length: 60 }, (_, i) => {
    if (i % 5 === 0) return null; // skip major positions
    const angle = (i / 60) * 2 * Math.PI - Math.PI / 2;
    const x1 = CX + TICK_R_IN_MINOR * Math.cos(angle);
    const y1 = CY + TICK_R_IN_MINOR * Math.sin(angle);
    const x2 = CX + TICK_R_OUT * Math.cos(angle);
    const y2 = CY + TICK_R_OUT * Math.sin(angle);
    return { x1, y1, x2, y2 };
  });

  const percentDisplay = Math.round(yearProgress * 100);
  const isCurrentYear = year === currentYear;

  return (
    <div className="relative flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
      {/* ── Outer 3D orbital rings (CSS 3D) ── */}
      <div
        className="absolute inset-0 preserve-3d pointer-events-none"
        style={{ width: SIZE, height: SIZE }}
      >
        {/* Ring 1 — tilted */}
        <div
          className="absolute inset-0 rounded-full preserve-3d anim-ring-1"
          style={{ transformOrigin: "center center" }}
        >
          <div
            className="absolute rounded-full"
            style={{
              inset: -14,
              border: "1px solid rgba(232,160,69,0.18)",
              boxShadow: "0 0 0 0.5px rgba(232,160,69,0.06) inset",
            }}
          />
          {/* Dot on ring 1 */}
          <div
            className="absolute rounded-full anim-pulse"
            style={{
              width: 5,
              height: 5,
              background: "var(--gold)",
              boxShadow: "var(--gold-glow)",
              top: "50%",
              left: -16,
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* Ring 2 — opposite tilt */}
        <div
          className="absolute inset-0 rounded-full preserve-3d anim-ring-2"
          style={{ transformOrigin: "center center" }}
        >
          <div
            className="absolute rounded-full"
            style={{
              inset: -26,
              border: "1px solid rgba(232,160,69,0.09)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 4,
              height: 4,
              background: "rgba(79,214,200,0.8)",
              boxShadow: "0 0 8px rgba(79,214,200,0.6)",
              top: "50%",
              right: -28,
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* Ring 3 — subtle outer */}
        <div
          className="absolute inset-0 rounded-full preserve-3d anim-ring-3"
          style={{ transformOrigin: "center center" }}
        >
          <div
            className="absolute rounded-full"
            style={{
              inset: -40,
              border: "1px solid rgba(255,255,255,0.04)",
            }}
          />
        </div>
      </div>

      {/* ── SVG Face ── */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="relative z-10"
        style={{ filter: "drop-shadow(0 0 24px rgba(0,0,0,0.8))" }}
      >
        <defs>
          {/* Radial gradient for center sphere */}
          <radialGradient id="sphereGrad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#2a2a38" />
            <stop offset="60%" stopColor="#111118" />
            <stop offset="100%" stopColor="#050507" />
          </radialGradient>

          {/* Gold gradient for progress arc */}
          <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5b860" />
            <stop offset="100%" stopColor="#c87820" />
          </linearGradient>

          {/* Ice gradient for decade ring */}
          <linearGradient id="iceArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4fd6c8" />
            <stop offset="100%" stopColor="#1a8a80" />
          </linearGradient>

          {/* Track ring gradient */}
          <radialGradient id="trackGrad" cx="50%" cy="50%" r="50%">
            <stop offset="72%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.015)" />
          </radialGradient>

          {/* Clip for annular rings */}
          <clipPath id="outerRingClip">
            <path
              d={[
                `M ${CX} ${CY - OUTER_R}`,
                `A ${OUTER_R} ${OUTER_R} 0 1 1 ${CX - 0.001} ${CY - OUTER_R}`,
                `M ${CX} ${CY - INNER_R}`,
                `A ${INNER_R} ${INNER_R} 0 1 0 ${CX - 0.001} ${CY - INNER_R}`,
              ].join(" ")}
              clipRule="evenodd"
              fillRule="evenodd"
            />
          </clipPath>
        </defs>

        {/* ── Background sphere ── */}
        <circle cx={CX} cy={CY} r={OUTER_R} fill="url(#sphereGrad)" />

        {/* ── Outer track ring ── */}
        <circle
          cx={CX} cy={CY} r={OUTER_R - 8}
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth={16}
        />

        {/* ── Inner track ring ── */}
        <circle
          cx={CX} cy={CY} r={INNER_R - 6}
          fill="none"
          stroke="rgba(255,255,255,0.025)"
          strokeWidth={12}
        />

        {/* ── Year progress arc ── */}
        {yearRing.d && (
          <path
            d={yearRing.d}
            fill="none"
            stroke="url(#goldArc)"
            strokeWidth={16}
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(232,160,69,0.7))",
            }}
          />
        )}

        {/* ── Decade progress arc ── */}
        {decadeRing.d && (
          <path
            d={decadeRing.d}
            fill="none"
            stroke="url(#iceArc)"
            strokeWidth={12}
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 4px rgba(79,214,200,0.5))",
            }}
          />
        )}

        {/* ── Month tick marks ── */}
        {monthTicks.map((t, i) => (
          <line
            key={i}
            x1={t.x1} y1={t.y1}
            x2={t.x2} y2={t.y2}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        ))}

        {/* ── Minor tick marks ── */}
        {minorTicks.map((t, i) =>
          t ? (
            <line
              key={i}
              x1={t.x1} y1={t.y1}
              x2={t.x2} y2={t.y2}
              stroke="rgba(255,255,255,0.07)"
              strokeWidth={0.8}
              strokeLinecap="round"
            />
          ) : null
        )}

        {/* ── Progress dot (end of year arc) ── */}
        {yearRing.d && yearProgress > 0.01 && (
          <circle
            cx={yearRing.endX}
            cy={yearRing.endY}
            r={4}
            fill="var(--gold-bright, #f5b860)"
            style={{ filter: "drop-shadow(0 0 5px rgba(232,160,69,0.9))" }}
          />
        )}

        {/* ── Center content ── */}
        {/* Year number */}
        <text
          x={CX}
          y={CY - 14}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#dcdce8"
          fontSize="36"
          fontFamily="var(--font-display, 'Space Grotesk'), sans-serif"
          fontWeight="700"
          letterSpacing="-2"
          style={{ filter: "drop-shadow(0 0 8px rgba(0,0,0,0.8))" }}
        >
          {year}
        </text>

        {/* Percent or label */}
        {isCurrentYear ? (
          <text
            x={CX}
            y={CY + 20}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#e8a045"
            fontSize="15"
            fontFamily="var(--font-mono, 'JetBrains Mono'), monospace"
            fontWeight="400"
            style={{ filter: "drop-shadow(0 0 6px rgba(232,160,69,0.6))" }}
          >
            {percentDisplay}%
          </text>
        ) : (
          <text
            x={CX}
            y={CY + 20}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={year < currentYear ? "rgba(184,184,204,0.5)" : "rgba(79,214,200,0.6)"}
            fontSize="11"
            fontFamily="var(--font-mono, 'JetBrains Mono'), monospace"
            letterSpacing="2"
          >
            {year < currentYear ? "PAST" : "FUTURE"}
          </text>
        )}

        {/* Separator micro-line */}
        <line
          x1={CX - 18} y1={CY + 5}
          x2={CX + 18} y2={CY + 5}
          stroke="rgba(232,160,69,0.25)"
          strokeWidth={0.75}
        />
      </svg>
    </div>
  );
}
