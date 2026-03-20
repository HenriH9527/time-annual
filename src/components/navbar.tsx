"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const { setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "回忆博物馆", href: "#museum" },
    { label: "树洞留言板", href: "#treehole" },
    { label: "会客厅",     href: "#lounge"   },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--ember)] bg-[rgba(5,5,7,0.88)] backdrop-blur-xl py-3"
          : "bg-transparent py-5"
      }`}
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
          {/* Theme toggle */}
          <button
            onClick={() => setTheme("light")}
            className="font-label text-[var(--fog)] hover:text-[var(--gold)] transition-colors duration-200"
            style={{ fontSize: 9 }}
            title="切换主题"
          >
            LIGHT
          </button>
          <div className="w-px h-3 bg-[var(--ember)]" />
          <button
            onClick={() => setTheme("dark")}
            className="font-label text-[var(--fog)] hover:text-[var(--gold)] transition-colors duration-200"
            style={{ fontSize: 9 }}
            title="切换主题"
          >
            DARK
          </button>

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
        style={{ background: "rgba(5,5,7,0.96)", backdropFilter: "blur(20px)" }}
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
        </nav>
      </div>
    </header>
  );
}
