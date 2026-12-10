"use client";

import { Check, Crown, ArrowRight } from "lucide-react";
import {
  BRIDAL_PACKAGES,
  formatPrice,
  type Currency,
} from "@/data/parlourData";

interface BridalSectionProps {
  currency: Currency;
  onSelectPackage: (packageName: string) => void;
}

export function BridalSection({
  currency,
  onSelectPackage,
}: BridalSectionProps) {
  return (
    <section
      id="bridal"
      className="relative py-24 sm:py-28 bg-[#0C0A09] text-[#F5EFE6] overflow-hidden"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[700px] rounded-full bg-[#C8A262]/6 blur-[160px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/30 bg-[#171310] px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
            <Crown className="h-3.5 w-3.5 text-[#C8A262]" />
            <span>The Bridal Atelier</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Bridal Couture{" "}
            <span className="italic text-[#E5C787]">Designed for Forever</span>
          </h2>
          <p className="text-sm sm:text-base text-[#B5A99B] leading-relaxed">
            Private soundproof bridal suites, dedicated dressing assistants, and
            camera-tested luxury formulations that stay luminous from the
            morning nikkah to the final rukhsati.
          </p>
        </div>

        {/* Bridal Tier Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {BRIDAL_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-3xl p-8 sm:p-9 transition-all duration-300 ${
                pkg.featured
                  ? "border-2 border-[#C8A262] bg-gradient-to-b from-[#1E1813] to-[#120F0D] shadow-[0_25px_70px_rgba(200,162,98,0.16)] lg:-translate-y-3"
                  : "border border-[#C8A262]/20 bg-[#14110F]/90 hover:border-[#C8A262]/50"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0C0A09] shadow-lg">
                  Signature Choice
                </div>
              )}

              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C8A262] mb-2">
                  {pkg.tier}
                </p>
                <h3 className="font-serif text-3xl text-[#F8F4EE] mb-3">
                  {pkg.name}
                </h3>
                <p className="text-sm text-[#A99D90] leading-relaxed mb-7">
                  {pkg.subtitle}
                </p>

                <div className="mb-7 pb-7 border-b border-[#C8A262]/15">
                  <span className="font-serif text-4xl text-[#E5C787]">
                    {formatPrice(pkg.pricePKR, pkg.priceUSD, currency)}
                  </span>
                  <span className="ml-2 text-xs uppercase tracking-[0.16em] text-[#8E8275]">
                    / Complete Suite
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#DED5C9]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8A262]/15 text-[#E5C787]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg.name)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer ${
                  pkg.featured
                    ? "bg-gradient-to-r from-[#C8A262] to-[#E5C787] text-[#0C0A09] hover:shadow-[0_10px_30px_rgba(200,162,98,0.35)]"
                    : "border border-[#C8A262]/40 text-[#F5EFE6] hover:bg-[#C8A262] hover:text-[#0C0A09]"
                }`}
              >
                <span>Reserve This Suite</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
