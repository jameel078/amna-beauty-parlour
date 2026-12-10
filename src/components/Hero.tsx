"use client";

import { ArrowRight, Star, ShieldCheck, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-12 overflow-hidden bg-[#0C0A09]">
      {/* Ambient Luxury Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-[#C8A262]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[420px] w-[420px] rounded-full bg-[#8C5E3C]/12 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C8A262]/30 bg-[#16120F]/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A262]" />
            <span>Lahore · Karachi · Private Bridal Suites</span>
          </div>

          <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.75rem] leading-[1.04] tracking-tight text-[#F8F4EE] font-normal">
            Where Timeless{" "}
            <span className="italic bg-gradient-to-r from-[#C8A262] via-[#F3DFB1] to-[#C8A262] bg-clip-text text-transparent font-normal">
              Radiance
            </span>{" "}
            Meets Premier Couture.
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#BEB3A5] font-light">
            An intimate sanctuary of high-fashion bridal artistry, glass-skin
            facial rituals, and bespoke hair couture—crafted for women who
            expect effortless, unforgettable elegance.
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

        {/* Right Framed Editorial Portrait */}
        <div
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
          style={{ perspective: "1200px" }}
        >
          <div className="group/card relative w-full max-w-[430px] transition-transform duration-500 hover:[transform:rotateY(-5deg)_rotateX(3deg)]">
            {/* Decorative Offset Gold Frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[220px] rounded-b-3xl border border-[#C8A262]/30 translate-x-2 translate-y-2"
            />

            {/* Main Arch Image */}
            <div className="relative overflow-hidden rounded-t-[220px] rounded-b-3xl border border-[#C8A262]/50 bg-[#16120F] aspect-[4/5] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
              <img
                src="/images/bridal-glam.jpg"
                alt="AMNA Premier Bridal Glam Portrait"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#E5C787]">
                    Signature Look · 2026
                  </p>
                  <p className="font-serif text-xl text-[#F8F4EE]">
                    Rose-Gold Barat Couture
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Credential Badge */}
            <div className="animate-float-slow absolute left-3 sm:-left-6 top-6 sm:top-12 rounded-2xl border border-[#C8A262]/35 bg-[#14110F]/90 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xl">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8A262]/15 text-[#E5C787]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-1 text-[#E5C787]">
                    <Star className="h-3 w-3 fill-[#E5C787]" />
                    <Star className="h-3 w-3 fill-[#E5C787]" />
                    <Star className="h-3 w-3 fill-[#E5C787]" />
                    <Star className="h-3 w-3 fill-[#E5C787]" />
                    <Star className="h-3 w-3 fill-[#E5C787]" />
                  </div>
                  <p className="text-[11px] text-[#E8DFD3] font-medium mt-0.5">
                    Dior · Charlotte Tilbury · NARS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Luxury Pillars Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-[#C8A262]/15 bg-[#13100E]/80 px-4 sm:px-6 py-4 text-center">
          {[
            "Private VIP Bridal Suites",
            "24K Gold & Glass-Skin Facials",
            "Olaplex & Keratin Hair Atelier",
            "Complimentary Bridal Consult",
          ].map((pillar) => (
            <div
              key={pillar}
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C9BDAF]"
            >
              <span className="text-[#C8A262] mr-2">✦</span>
              {pillar}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
