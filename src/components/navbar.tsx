"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, User, Settings } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const { setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "回忆博物馆", href: "#museum" },
    { name: "树洞留言板", href: "#treehole" },
    { name: "会客厅", href: "#lounge" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-sm border-b border-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45 group-hover:border-primary shrink-0 overflow-hidden">
                {/* Custom Inline SVG for "Time Annual" Tree Rings */}
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  className="w-full h-full text-primary"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <circle cx="50" cy="50" r="42" className="opacity-20" />
                  <circle cx="50" cy="50" r="32" className="opacity-40" />
                  <circle cx="50" cy="50" r="22" strokeDasharray="4 4" className="animate-[spin_20s_linear_infinite]" />
                  <circle cx="50" cy="50" r="10" fill="currentColor" className="opacity-80" />
                  <line x1="50" y1="50" x2="50" y2="28" strokeWidth="2" strokeLinecap="round" className="origin-center animate-[spin_60s_linear_infinite]" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-playfair text-xl font-semibold leading-tight tracking-wide text-foreground">
                  Time Annual
                </span>
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                  时间年轮
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary transition-all duration-300 ease-out group-hover:w-full opacity-0 group-hover:opacity-100"></span>
              </Link>
            ))}
          </nav>

          {/* User Operations Setup */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-foreground/70 hover:text-primary transition-colors rounded-full hover:bg-muted">
              <Settings size={18} />
            </button>
            <div className="h-4 w-px bg-border"></div>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 p-1 pr-3 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/30 transition-all shadow-sm cursor-pointer group outline-none">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <User size={16} />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>主题设置</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem onClick={() => setTheme("light")}>
                        浅色
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTheme("dark")}>
                        深色
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setTheme("system")}>
                        跟随系统
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  登陆
                </DropdownMenuItem>
                <DropdownMenuItem>
                  登出
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-medium text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="h-px w-full bg-border my-2"></div>
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <User size={18} />
              </div>
              <span className="font-medium">User Profile</span>
            </div>
            <button className="p-3 text-foreground/70 hover:text-primary transition-colors rounded-full hover:bg-muted">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
