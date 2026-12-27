"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenMemberAccess: () => void;
  activeCity: string;
  onSelectCity: (cityId: string) => void;
  variant?: "light" | "dark";
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMemberAccess,
  variant = "light",
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Cars", href: "/explore" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Savings calculator", href: "/#calculator" },
    { label: "For dealers", href: "/dealer" },
  ];

  const isOverDarkHero = variant === "dark" && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-200 ${
          isScrolled
            ? "bg-surface/95 backdrop-blur-md border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-editorial h-full">
          <nav className="flex items-center justify-between h-full">
            {/* Left: Serif Wordmark Only */}
            <Link
              href="/"
              className={`font-serif text-[26px] leading-none tracking-display transition-colors ${
                isOverDarkHero ? "text-obsidian-text" : "text-ink-primary"
              }`}
            >
              Apex Pool
            </Link>

            {/* Center: 4 Links, 15px, Secondary Color, Animated Underline */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 text-[15px] font-medium transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${
                    isOverDarkHero
                      ? "text-obsidian-secondary hover:text-obsidian-text"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right: Sign in text link + Start saving solid primary button */}
            <div className="hidden md:flex items-center gap-6">
              <button
                type="button"
                onClick={onOpenMemberAccess}
                className={`text-[15px] font-medium transition-colors ${
                  isOverDarkHero
                    ? "text-obsidian-secondary hover:text-obsidian-text"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                Sign in
              </button>

              <Link href="/explore" className="btn-primary">
                Start saving
              </Link>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`md:hidden w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                isOverDarkHero
                  ? "text-obsidian-text hover:bg-obsidian-surface"
                  : "text-ink-primary hover:bg-surface-subtle"
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-canvas flex flex-col justify-between md:hidden"
          >
            {/* Top Bar */}
            <div className="container-editorial h-[72px] flex items-center justify-between border-b border-line shrink-0">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-[26px] leading-none tracking-display text-ink-primary"
              >
                Apex Pool
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-12 h-12 rounded-full flex items-center justify-center text-ink-primary hover:bg-surface-subtle transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center: Large Serif Links */}
            <div className="container-editorial py-10 flex flex-col gap-6 flex-1 justify-center">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.04 * index }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-[36px] leading-[1.2] tracking-display text-ink-primary hover:text-accent transition-colors block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="container-editorial pb-10 pt-6 border-t border-line flex flex-col gap-3 shrink-0">
              <Link
                href="/explore"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full"
              >
                Start saving
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMemberAccess();
                }}
                className="btn-secondary w-full"
              >
                Sign in
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
