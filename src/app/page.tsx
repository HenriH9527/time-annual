import { Navbar } from "@/components/navbar";
import { Timeline } from "@/components/timeline";
import { YearSlideshow } from "@/components/year-slideshow";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col relative overflow-hidden" style={{ background: "var(--void)" }}>

      {/* ── Ambient atmosphere ── */}
      <div className="ambient-top" />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0" />
      <div className="scanline" />

      {/* ── Secondary glow — bottom left counterpoint ── */}
      <div
        className="fixed bottom-0 left-0 pointer-events-none z-0"
        style={{
          width: 500,
          height: 400,
          background: "radial-gradient(ellipse at bottom left, rgba(79,214,200,0.025) 0%, transparent 65%)",
        }}
      />

      <Navbar />

      <main className="flex-1 flex flex-col relative z-10" style={{ paddingTop: 96 }}>

        {/* ═══════════════════════════════════════════════════
            HERO SECTION
        ═══════════════════════════════════════════════════ */}
        <section className="px-6 sm:px-10 lg:px-16 pt-12 pb-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-2">

              {/* Eyebrow */}
              <div
                className="fade-up delay-1"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  opacity: 0.85,
                }}
              >
                Time Annual · 时间年轮
              </div>

              {/* Headline */}
              <h1
                className="fade-up delay-2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.6rem, 6vw, 5rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  lineHeight: 0.96,
                  color: "var(--bone)",
                }}
              >
                你的时光
                <br />
                <span
                  style={{
                    color: "var(--gold)",
                    textShadow: "var(--gold-text)",
                  }}
                >
                  博物馆
                </span>
              </h1>

              {/* Subhead */}
              <p
                className="fade-up delay-3"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "var(--fog)",
                  maxWidth: 380,
                  marginTop: 12,
                }}
              >
                每一年都是一个展厅。拖动时间轴，走进属于你的记忆长廊。
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            TIMELINE RAIL
        ═══════════════════════════════════════════════════ */}
        <section
          className="fade-up delay-4"
          style={{ marginBottom: 0 }}
        >
          <Timeline />
        </section>

        {/* ═══════════════════════════════════════════════════
            YEAR CONTENT
        ═══════════════════════════════════════════════════ */}
        <section
          className="px-6 sm:px-10 lg:px-16 py-14 fade-up delay-5"
        >
          <div className="max-w-7xl mx-auto">
            <YearSlideshow />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            FOOTER
        ═══════════════════════════════════════════════════ */}
        <footer
          className="px-6 sm:px-10 lg:px-16 py-8"
          style={{ borderTop: "1px solid var(--ember)" }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.14em",
                color: "var(--mist)",
              }}
            >
              © 2026 TIME ANNUAL
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.12em",
                color: "var(--mist)",
              }}
            >
              1990 — 2026
            </span>
          </div>
        </footer>

      </main>
    </div>
  );
}
