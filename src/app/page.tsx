import { Navbar } from "@/components/navbar";
import { Timeline } from "@/components/timeline";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col relative overflow-hidden">
      {/* Background Decoratives */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex flex-col items-center pt-32 pb-16 px-4 relative z-10 w-full space-y-16">

        {/* Timeline Component represents the core feature */}
        <div className="w-full  animate-in mt-[-40px] fade-in slide-in-from-top-12 duration-1000 fill-mode-forwards">
          <Timeline />
        </div>

        <div className="max-w-3xl w-full text-center space-y-8 opacity-0 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-forwards">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-medium text-foreground tracking-tight">
            时间的痕迹 <br className="hidden sm:block" />
            <span className="text-primary italic">留存在此</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground font-light max-w-xl mx-auto">
            The passage of time leaves graceful rings. Stay exactly here, let your memories root.
          </p>
          <div className="mt-8 w-px h-24 bg-gradient-to-b from-primary/50 to-transparent mx-auto"></div>
        </div>
      </main>
    </div>
  );
}
