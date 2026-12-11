"use client";

import { Sparkles } from "lucide-react";
import { PARTNER_BRANDS } from "@/data/parlourData";

const TRIO_PORTRAITS = [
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

export function BridalTrioShowcase() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#0C0A09] text-[#F5EFE6] border-t border-[#C8A262]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/30 bg-[#16120F] px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A262]" />
              <span>Signature Bridal Trio</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#F8F4EE]">
              Transforming Beauty,{" "}
              <span className="italic text-[#E5C787]">Elevating</span>{" "}
              Confidence.
            </h2>

            <p className="text-sm sm:text-base text-[#B5A99B] leading-relaxed">
              From royal Barat glamour to sunlit Nikkah grace and soft Walima
              luminosity—every look is sculpted with authentic international
              luxury formulations.
            </p>
          </div>

          {/* Right 3 Staggered Bridal Portraits */}
          <div className="lg:col-span-7 pb-8 sm:pb-12">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 items-start">
              {TRIO_PORTRAITS.map((item) => (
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
        <div className="mt-14 sm:mt-16 overflow-hidden rounded-2xl border border-[#C8A262]/20 bg-[#13100E]/90 py-4">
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
