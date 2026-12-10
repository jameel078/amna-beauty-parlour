"use client";

import { useState } from "react";
import { Clock, ArrowUpRight, Sparkles } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  formatPrice,
  type Currency,
} from "@/data/parlourData";

interface ServicesSectionProps {
  currency: Currency;
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({
  currency,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof SERVICE_CATEGORIES)[number]["id"]>("makeup");

  const filteredServices = SERVICES.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 bg-[#F8F4EE] text-[#171310]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#8C6B32] font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Curated Service Menu</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#171310]">
              Bespoke Rituals for{" "}
              <span className="italic text-[#8C6B32]">Skin, Hair &amp; Soul</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#5C5248] leading-relaxed">
            Every appointment begins with a personalized consultation and
            authentic luxury formulations tailored to your undertone, texture,
            and occasion.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-10 sm:mb-12 border-b border-[#171310]/10 pb-5">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#171310] text-[#F8F4EE] shadow-md"
                    : "bg-[#EFE8DD] text-[#5C5248] hover:bg-[#E4DACB] hover:text-[#171310]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#171310]/10 bg-white/80 p-7 sm:p-8 transition-all duration-300 hover:border-[#C8A262] hover:shadow-[0_18px_45px_rgba(23,19,16,0.07)]"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 mb-3">
                  <div>
                    {service.badge && (
                      <span className="inline-block mb-2 rounded-full bg-[#C8A262]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6B32]">
                        {service.badge}
                      </span>
                    )}
                    <h3 className="font-serif text-2xl sm:text-[1.65rem] text-[#171310] leading-snug">
                      {service.name}
                    </h3>
                  </div>

                  <span className="shrink-0 font-serif text-xl sm:text-2xl font-semibold text-[#8C6B32]">
                    {formatPrice(service.pricePKR, service.priceUSD, currency)}
                  </span>
                </div>

                <p className="text-sm text-[#5C5248] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#171310]/10">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#756A5E]">
                  <Clock className="h-3.5 w-3.5 text-[#8C6B32]" />
                  {service.duration}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(service.name)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171310] group-hover:text-[#8C6B32] transition-colors cursor-pointer"
                >
                  <span>Reserve</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
