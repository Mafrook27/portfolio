"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "next-themes";
import { cn } from "@/app/utils";

const navLinks = [
  { name: "About", href: "#hero" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Chronicles", href: "#chronicle" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8 py-4 flex justify-between items-center",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-outline/10 shadow-[0_0_20px_rgba(161,250,255,0.05)]"
          : "bg-transparent"
      )}
    >
      <div className="text-2xl font-black text-foreground dark:text-white tracking-widest uppercase font-headline">
        Mafrook
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-on-surface-variant hover:text-primary transition-all font-headline font-bold tracking-tighter hover:scale-105"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-full hover:bg-surface-container-highest transition-colors text-primary"
        >
          {theme === "dark" ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
        </button>

        <button className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-full font-headline font-bold uppercase tracking-tighter hover:scale-105 transition-all duration-300 active:scale-95 text-xs">
          Hire Me
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-foreground"
        >
          {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface-container-highest border-b border-outline/10 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-headline font-bold text-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-headline font-bold uppercase tracking-widest">
              Hire Architect
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
