"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import type { Currency } from "@/data/parlourData";

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

const NAV_LINKS = [
  { label: "3D Reel", href: "#atelier-3d" },
  { label: "Services", href: "#services" },
  { label: "Bridal Atelier", href: "#bridal" },
  { label: "Lookbook", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

export function Navbar({ currency, onCurrencyChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0C0A09]/90 backdrop-blur-xl border-b border-[#C8A262]/20 py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
          : "bg-gradient-to-b from-[#0C0A09]/85 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A262]/50 bg-[#C8A262]/10 text-[#E5C787] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-[0.26em] text-[#F5EFE6] font-semibold">
              AMNA
            </span>
            <span className="text-[9px] uppercase tracking-[0.32em] text-[#C8A262] mt-0.5">
              Premier Beauty Atelier
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] text-[#D8CFC2] hover:text-[#E5C787] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <div
            className="flex items-center rounded-full border border-[#C8A262]/30 bg-[#151210]/80 p-0.5 text-[11px] font-medium"
            role="group"
            aria-label="Currency selector"
          >
            {(["PKR", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => onCurrencyChange(curr)}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === curr
                    ? "bg-[#C8A262] text-[#0C0A09] font-semibold"
                    : "text-[#A79B8E] hover:text-[#F5EFE6]"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0C0A09] shadow-[0_0_25px_rgba(200,162,98,0.25)] hover:shadow-[0_0_35px_rgba(200,162,98,0.45)] transition-all hover:-translate-y-0.5"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#F5EFE6] hover:text-[#E5C787]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#120F0D]/95 backdrop-blur-xl border-b border-[#C8A262]/20 px-6 py-6 space-y-5">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#E8DFD3] hover:text-[#E5C787]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#C8A262]/15">
            <div className="flex items-center rounded-full border border-[#C8A262]/30 bg-[#1B1714] p-0.5 text-xs">
              {(["PKR", "USD"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onCurrencyChange(curr)}
                  className={`px-3 py-1 rounded-full ${
                    currency === curr
                      ? "bg-[#C8A262] text-[#0C0A09] font-semibold"
                      : "text-[#A79B8E]"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-[#C8A262] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C0A09]"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
