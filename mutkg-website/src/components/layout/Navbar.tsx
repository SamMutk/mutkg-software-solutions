"use client";

import React, { useState, useEffect } from "react";
import { MutkGLogo } from "@/components/brand/MutkGLogo";
import { NAV_ITEMS } from "@/lib/siteData";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-navy-900 border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="focus:outline-none">
          <MutkGLogo variant="light" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-200 hover:text-gold-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#quote-estimator"
            className="inline-flex items-center gap-1.5 bg-electric-500 hover:bg-electric-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition shadow-sm"
          >
            Request a Quotation
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-slate-200 hover:bg-white/10 transition"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-950 border-t border-white/10 px-4 py-5 space-y-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-base font-medium text-slate-200 hover:bg-white/5 hover:text-gold-500 transition"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#quote-estimator"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-electric-500 hover:bg-electric-600 text-white text-sm font-semibold px-4 py-3 rounded-lg transition"
            >
              Request a Quotation
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
