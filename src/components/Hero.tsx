"use client";

import { ArrowRight, Star, ShieldCheck, Sparkles } from "lucide-react";
import { PARTNER_BRANDS } from "@/data/parlourData";

const HERO_PORTRAITS = [
  {
    src: "/images/bridal-glam.jpg",
    alt: "AMNA Signature Barat Bridal Couture",
    label: "Barat & Nikkah",
    offset: "translate-y-0",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
    alt: "AMNA Walima & Reception Couture",
    label: "Walima Glam",
    offset: "translate-y-6 sm:translate-y-10",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80",
    alt: "AMNA Editorial Soft Glam",
    label: "Soft Editorial",
    offset: "translate-y-2 sm:translate-y-4",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-10 overflow-hidden bg-[#0C0A09]">
      {/* Ambient Luxury Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-[#C8A262]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[420px] w-[420px] rounded-full bg-[#8C5E3C]/12 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C8A262]/30 bg-[#16120F]/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A262]" />
            <span>Kasur · Private Bridal Suites</span>
          </div>

          <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-tight text-[#F8F4EE] font-normal">
            Transforming Beauty,{" "}
            <span className="italic bg-gradient-to-r from-[#C8A262] via-[#F3DFB1] to-[#C8A262] bg-clip-text text-transparent font-normal">
              Elevating
            </span>{" "}
            Confidence.
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#BEB3A5] font-light">
            An intimate sanctuary of high-fashion bridal artistry, clinical
            aesthetics, glass-skin rituals, and bespoke hair couture—crafted in
            timeless obsidian &amp; champagne luxury.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#booking"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0C0A09] shadow-[0_12px_35px_rgba(200,162,98,0.3)] hover:shadow-[0_16px_45px_rgba(200,162,98,0.45)] transition-all hover:-translate-y-0.5"
            >
              <span>Reserve Your Session</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/40 bg-[#151210]/60 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5EFE6] hover:border-[#E5C787] hover:bg-[#1E1915] transition-all"
            >
              Explore Service Menu
            </a>
          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-7 sm:pt-8 border-t border-[#C8A262]/15 max-w-lg">
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#E5C787]">1,200+</p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#9C8F82] mt-1">
                Brides Styled
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#E5C787]">4.9 ★</p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#9C8F82] mt-1">
                Verified Rating
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#E5C787]">100%</p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#9C8F82] mt-1">
                Luxury Brands
              </p>
            </div>
          </div>
        </div>

        {/* Right 3 Staggered Bridal Portraits (AMNA Obsidian & Gold Theme) */}
        <div className="lg:col-span-6 relative pb-10 sm:pb-12">
          {/* Subtle Floating Brand Credential Pill */}
          <div className="animate-float-slow mb-5 sm:mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C8A262]/35 bg-[#14110F]/90 backdrop-blur-md px-4 py-2 shadow-xl">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C8A262]/15 text-[#E5C787]">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <div className="flex items-center gap-1 text-[#E5C787]">
              <Star className="h-3 w-3 fill-[#E5C787]" />
              <Star className="h-3 w-3 fill-[#E5C787]" />
              <Star className="h-3 w-3 fill-[#E5C787]" />
              <Star className="h-3 w-3 fill-[#E5C787]" />
              <Star className="h-3 w-3 fill-[#E5C787]" />
            </div>
            <span className="text-[11px] text-[#E8DFD3] font-medium">
              Dior · Charlotte Tilbury · NARS
            </span>
          </div>

          {/* 3-Portrait Staggered Editorial Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 items-start">
            {HERO_PORTRAITS.map((item) => (
              <div
                key={item.label}
                className={`group relative overflow-hidden rounded-2xl border border-[#C8A262]/40 bg-[#16120F] aspect-[3/5] shadow-[0_20px_50px_rgba(0,0,0,0.75)] ${item.offset}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/85 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 sm:bottom-3.5 left-2.5 sm:left-3.5 right-2.5">
                  <p className="text-[8px] sm:text-[10px] uppercase tracking-[0.18em] text-[#E5C787] font-medium truncate">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Luxury Partner Brand Marquee Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full mt-12 sm:mt-16">
        <div className="overflow-hidden rounded-2xl border border-[#C8A262]/20 bg-[#13100E]/90 py-4">
          <div className="flex w-max animate-marquee gap-10 sm:gap-16 px-6">
            {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
              <span
                key={`${brand}-${idx}`}
                className="shrink-0 font-serif text-sm sm:text-base tracking-[0.28em] text-[#C8A262]/90 uppercase"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
