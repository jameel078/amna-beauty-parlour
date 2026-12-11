"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Currency } from "@/data/parlourData";

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Bridal Atelier", href: "/#bridal" },
  { label: "Lookbook", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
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
          ? "bg-[#0C0A09]/92 backdrop-blur-xl border-b border-[#C8A262]/25 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
          : "bg-gradient-to-b from-[#0C0A09]/90 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Luxury AMNA Crest Logo -> Always links to Home (/) */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A262]/60 bg-gradient-to-br from-[#231B14] to-[#0E0B09] shadow-[0_0_20px_rgba(200,162,98,0.22)] transition-transform duration-300 group-hover:scale-105">
            <span className="absolute inset-0.5 rounded-full border border-[#E5C787]/25" />
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-5 w-5 text-[#E5C787]"
              aria-hidden="true"
            >
              <path
                d="M16 5L7.5 26H10.8L12.7 21H19.3L21.2 26H24.5L16 5ZM13.7 18.2L16 11.8L18.3 18.2H13.7Z"
                fill="currentColor"
              />
              <path
                d="M16 2.5L17 4.2L16 5L15 4.2L16 2.5Z"
                fill="#C8A262"
              />
            </svg>
          </span>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl sm:text-[1.7rem] tracking-[0.28em] bg-gradient-to-r from-[#F8F4EE] via-[#E5C787] to-[#F8F4EE] bg-clip-text text-transparent font-semibold">
              AMNA
            </span>
            <span className="text-[8.5px] uppercase tracking-[0.34em] text-[#C8A262] mt-1">
              Premier Beauty Atelier
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] text-[#D8CFC2] hover:text-[#E5C787] transition-colors"
            >
              {link.label}
            </Link>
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

          <Link
            href="/#booking"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0C0A09] shadow-[0_0_25px_rgba(200,162,98,0.25)] hover:shadow-[0_0_35px_rgba(200,162,98,0.45)] transition-all hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#F5EFE6] hover:text-[#E5C787] cursor-pointer"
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
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#E8DFD3] hover:text-[#E5C787]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#C8A262]/15">
            <div className="flex items-center rounded-full border border-[#C8A262]/30 bg-[#1B1714] p-0.5 text-xs">
              {(["PKR", "USD"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onCurrencyChange(curr)}
                  className={`px-3 py-1 rounded-full cursor-pointer ${
                    currency === curr
                      ? "bg-[#C8A262] text-[#0C0A09] font-semibold"
                      : "text-[#A79B8E]"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
            <Link
              href="/#booking"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-[#C8A262] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C0A09]"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
