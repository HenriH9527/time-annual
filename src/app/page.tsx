import { Navbar } from "@/components/navbar";
import { Timeline } from "@/components/timeline";
import { YearSlideshow } from "@/components/year-slideshow";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col relative overflow-hidden">
      {/* Background Decoratives */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex flex-col items-center pt-32 pb-16 px-4 relative z-10 w-full space-y-12">

        {/* Timeline Component */}
        <div className="w-full animate-in mt-[-40px] fade-in slide-in-from-top-12 duration-1000 fill-mode-forwards">
          <Timeline />
        </div>

        {/* Year Content Slideshow */}
        <div className="w-full max-w-[100%]">
          <YearSlideshow />
        </div>

      </main>
    </div>
  );
}
