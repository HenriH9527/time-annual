import { Navbar } from "@/components/navbar";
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
        <section className="px-6 sm:px-10 lg:px-16 py-8 sm:py-10 fade-up delay-2">
          <div className="max-w-7xl mx-auto">
            <YearSlideshow />
          </div>
        </section>

        <footer
          className="px-6 sm:px-10 lg:px-16 py-8"
          style={{ borderTop: "1px solid var(--ember)" }}
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
              TIMELINE CURATION · 1990 — 2026
            </span>
          </div>
        </footer>

      </main>
    </div>
  );
}
