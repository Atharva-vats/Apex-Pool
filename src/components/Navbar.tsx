"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenMemberAccess: () => void;
  activeCity: string;
  onSelectCity: (cityId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMemberAccess }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Showroom", href: "/explore" },
    { label: "Dealer Desk", href: "/dealer" },
    { label: "Active Pools", href: "/#active-pools" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Calculator", href: "/#calculator" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? "bg-surface/95 backdrop-blur-md border-b border-line"
          : "bg-canvas/90 backdrop-blur-sm border-b border-line"
      }`}
    >
      <div className="container-editorial">
        <nav className="flex items-center justify-between h-20">
          {/* Left: Brand Wordmark */}
          <Link href="/" className="flex items-center gap-3 group">
            <span
              className="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center transition-colors group-hover:border-accent"
              aria-hidden="true"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            </span>
            <span className="font-serif text-2xl tracking-display text-ink-primary">
              Apex Pool
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium text-ink-secondary hover:text-ink-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Member Access Secondary Action */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMemberAccess}
              className="btn-secondary"
            >
              Member Access
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-12 h-12 rounded-full border border-line flex items-center justify-center text-ink-primary hover:bg-surface-subtle transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-line">
          <div className="container-editorial py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[16px] font-medium text-ink-primary border-b border-line last:border-b-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMemberAccess();
                }}
                className="btn-primary w-full"
              >
                Member Access
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
