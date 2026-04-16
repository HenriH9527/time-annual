"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";

function ThemeToggle({
  theme,
  onToggle,
  compact = false,
}: {
  theme?: string;
  onToggle: () => void;
  compact?: boolean;
}) {
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group relative inline-flex overflow-hidden border border-[var(--ember)] transition-all duration-500 hover:border-[var(--gold)] ${
        compact ? "h-8 w-8 items-center justify-center rounded-full p-[3px]" : "h-8 w-[56px] items-center rounded-full p-[3px]"
      }`}
      style={{
        background: "linear-gradient(180deg, var(--glass-bg-start), var(--glass-bg-end))",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        boxShadow: compact
          ? "0 4px 14px var(--gold-trace), 0 0 0 1px rgba(255,255,255,0.03) inset"
          : "0 6px 18px var(--gold-trace), 0 0 0 1px rgba(255,255,255,0.03) inset",
      }}
      aria-label={isLight ? "切换到夜间主题" : "切换到白天主题"}
      title={isLight ? "切换到夜间主题" : "切换到白天主题"}
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: isLight
            ? "radial-gradient(circle at 74% 50%, var(--gold-halo), transparent 38%)"
            : "radial-gradient(circle at 26% 50%, var(--gold-halo), transparent 38%)",
        }}
      />
      <span
        className="pointer-events-none absolute inset-x-1 top-0 h-px opacity-70"
        style={{
          background: "linear-gradient(90deg, transparent, var(--glass-highlight-strong), transparent)",
        }}
      />
      {!compact ? (
        <>
          <span
            className={`absolute top-[3px] h-[26px] w-[26px] rounded-full transition-all duration-500 ${
              isLight ? "left-[calc(100%-1.8125rem)]" : "left-[3px]"
            }`}
            style={{
              background: isLight
                ? "linear-gradient(145deg, #fff7e8, var(--gold-bright))"
                : "linear-gradient(145deg, var(--gold-bright), var(--gold))",
              boxShadow: isLight
                ? "0 0 16px var(--gold-halo), 0 1px 0 rgba(255,255,255,0.55) inset"
                : "0 0 16px var(--gold-halo), 0 1px 0 rgba(255,255,255,0.18) inset",
            }}
          />
          <span className="relative z-10 flex w-full items-center justify-between px-[3px]">
            <span
              className={`flex h-[26px] w-[26px] items-center justify-center rounded-full transition-all duration-500 ${
                isLight ? "scale-[0.82] opacity-40" : "scale-100 opacity-100"
              }`}
              style={{
                color: isLight ? "var(--fog)" : "var(--primary-foreground)",
                background: isLight ? "transparent" : "rgba(255,255,255,0.06)",
              }}
            >
              <Moon size={11} strokeWidth={2.1} />
            </span>
            <span
              className={`flex h-[26px] w-[26px] items-center justify-center rounded-full transition-all duration-500 ${
                isLight ? "scale-100 opacity-100" : "scale-[0.82] opacity-40"
              }`}
              style={{
                color: isLight ? "var(--primary-foreground)" : "var(--fog)",
                background: isLight ? "rgba(255,255,255,0.28)" : "transparent",
              }}
            >
              <Sun size={11} strokeWidth={2.1} />
            </span>
          </span>
        </>
      ) : (
        <span
          className="relative z-10 flex h-full w-full items-center justify-center rounded-full transition-all duration-500"
          style={{
            background: isLight
              ? "linear-gradient(145deg, rgba(255,255,255,0.45), var(--gold-trace))"
              : "linear-gradient(145deg, var(--gold-trace), transparent)",
            color: "var(--gold)",
            boxShadow: "0 0 0 1px var(--glass-gold-border) inset, 0 1px 0 rgba(255,255,255,0.1) inset",
          }}
        >
          {isLight ? <Sun size={12} strokeWidth={2.1} /> : <Moon size={12} strokeWidth={2.1} />}
        </span>
      )}
    </button>
  );
}

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeTheme = resolvedTheme;
  const toggleTheme = () => setTheme(activeTheme === "light" ? "dark" : "light");

  const navLinks = [
    { label: "焦点展区", href: "#showcase" },
    { label: "时间轴", href: "#chronicle" },
    { label: "内容块", href: "#collections" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--ember)] backdrop-blur-xl py-3"
          : "bg-transparent py-5"
      }`}
      style={scrolled ? { background: "var(--navbar-bg)" } : undefined}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 group">
          {/* Tree-ring mark */}
          <div className="relative w-9 h-9 shrink-0">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
              <circle cx="50" cy="50" r="44" stroke="rgba(232,160,69,0.18)" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="33" stroke="rgba(232,160,69,0.30)" strokeWidth="1.5" />
              <circle
                cx="50" cy="50" r="21"
                stroke="rgba(232,160,69,0.55)" strokeWidth="1.5"
                strokeDasharray="5 3"
                className="origin-center"
                style={{ animation: "spin 22s linear infinite", transformBox: "fill-box", transformOrigin: "center" }}
              />
              <circle cx="50" cy="50" r="8" fill="rgba(232,160,69,0.85)" />
              <line
                x1="50" y1="50" x2="50" y2="24"
                stroke="rgba(232,160,69,0.9)" strokeWidth="2" strokeLinecap="round"
                style={{ animation: "spin 60s linear infinite", transformBox: "fill-box", transformOrigin: "50px 50px" }}
              />
            </svg>
          </div>

          <div className="flex flex-col leading-none">
            <span
              className="font-display text-[1.05rem] font-semibold tracking-tight"
              style={{ color: "var(--bone)", fontFamily: "var(--font-display)" }}
            >
              Time Annual
            </span>
            <span
              className="font-label mt-0.5"
              style={{ fontSize: 9 }}
            >
              时间年轮
            </span>
          </div>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="relative text-[13px] tracking-wide transition-colors duration-200 group"
              style={{ color: "var(--smoke)", fontFamily: "var(--font-sans)" }}
            >
              <span className="group-hover:text-[var(--bone)] transition-colors duration-200">{l.label}</span>
              <span
                className="absolute -bottom-0.5 left-0 h-px bg-[var(--gold)] transition-all duration-300 w-0 group-hover:w-full"
              />
            </Link>
          ))}
        </nav>

        {/* ── Right controls ── */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle theme={activeTheme} onToggle={toggleTheme} />
          <div className="w-px h-3 bg-[var(--ember)]" />

          {/* CTA */}
          <button
            className="glass-gold px-4 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-opacity duration-200 hover:opacity-80"
            style={{
              color: "var(--gold)",
              fontFamily: "var(--font-mono)",
              borderRadius: 2,
            }}
          >
            登录
          </button>
        </div>

        {/* ── Mobile burger ── */}
        <button
          className="md:hidden p-2 text-[var(--smoke)] hover:text-[var(--bone)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? "max-h-60 border-b border-[var(--ember)]" : "max-h-0"
        }`}
        style={{ background: "var(--navbar-mobile-bg)", backdropFilter: "blur(20px)" }}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[14px] border-b border-[var(--ember)] last:border-0 transition-colors duration-200"
              style={{ color: "var(--smoke)", fontFamily: "var(--font-sans)" }}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 flex justify-end">
            <ThemeToggle theme={activeTheme} onToggle={toggleTheme} compact />
          </div>
        </nav>
      </div>
    </header>
  );
}
