import { Navbar } from "@/components/navbar";
import { Timeline } from "@/components/timeline";
import { YearSlideshow } from "@/components/year-slideshow";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col relative overflow-hidden">
      {/* Ambient background glow — subtle, non-distracting */}
      <div className="fixed top-0 right-0 w-[40vw] h-[40vh] rounded-full bg-primary/6 blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-[30vw] h-[30vh] rounded-full bg-primary/4 blur-[120px] pointer-events-none -z-10" />

      <Navbar />

      <main className="flex-1 flex flex-col pt-28 pb-20 relative z-10">

        {/* ── Section Label ───────────────────────────────────────────────── */}
        <div className="px-8 sm:px-12 lg:px-16 mb-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono">
            Time Annual · 时间年轮
          </span>
        </div>

        {/* ── Timeline Rail ─────────────────────────────────────────────── */}
        <div className="w-full animate-in fade-in slide-in-from-top-6 duration-700 fill-mode-forwards">
          <Timeline />
        </div>

        {/* ── Content ───────────────────────────────────────────────────── */}
        <div
          className="px-8 sm:px-12 lg:px-16 mt-14 animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          <YearSlideshow />
        </div>

      </main>
    </div>
  );
}
