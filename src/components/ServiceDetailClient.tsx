"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  MapPin,
  CreditCard,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  PARTNER_BRANDS,
  formatPrice,
  type Currency,
  type ServiceItem,
} from "@/data/parlourData";

interface ServiceDetailClientProps {
  service: ServiceItem;
}

const CATEGORY_WORK_GALLERY: Record<
  ServiceItem["category"],
  { src: string; caption: string }[]
> = {
  makeup: [
    { src: "/images/bridal-glam.jpg", caption: "Luminous Airbrush & Bridal Finish" },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      caption: "Sculpted Eye & Champagne Glow",
    },
    {
      src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      caption: "Long-Wear Red Carpet Glam",
    },
  ],
  hair: [
    {
      src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      caption: "Silk Blowout & Dimensional Shine",
    },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      caption: "Soft Waves & Couture Styling",
    },
    { src: "/images/bridal-glam.jpg", caption: "Bridal Hair & Floral Setting" },
  ],
  skin: [
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      caption: "Diamond Exfoliation & Serum Infusion",
    },
    {
      src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      caption: "Glass-Skin Radiance & Hydration",
    },
    { src: "/images/bridal-glam.jpg", caption: "Pre-Bridal Luminous Complexion" },
  ],
  nails: [
    {
      src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      caption: "Precision Nail Care & Polish",
    },
    { src: "/images/bridal-glam.jpg", caption: "Bridal Hand & Mehndi Artistry" },
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      caption: "Relaxing Spa Pedicure & Paraffin",
    },
  ],
  aesthetics: [
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      caption: "Clinical Skin Assessment & Glow",
    },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      caption: "Even-Toned Porcelain Complexion",
    },
    {
      src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      caption: "Zero-Downtime Firm & Radiant Skin",
    },
  ],
};

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const [currency, setCurrency] = useState<Currency>("PKR");

  const categoryLabel =
    SERVICE_CATEGORIES.find((c) => c.id === service.category)?.label ??
    service.category;

  const relatedServices = SERVICES.filter(
    (item) => item.category === service.category && item.id !== service.id
  ).slice(0, 3);

  const workGallery = CATEGORY_WORK_GALLERY[service.category];

  const paymentTiers = [
    {
      name: "Senior Specialist",
      pricePKR: service.pricePKR,
      priceUSD: service.priceUSD,
      note: "Standard studio appointment with full luxury formulations",
    },
    {
      name: "Master Creative Director",
      pricePKR: Math.round(service.pricePKR * 1.35),
      priceUSD: Math.round(service.priceUSD * 1.35),
      note: "Priority scheduling with our Lead Creative Director",
    },
    {
      name: "VIP Private Suite Experience",
      pricePKR: Math.round(service.pricePKR * 1.55),
      priceUSD: Math.round(service.priceUSD * 1.55),
      note: "Private soundproof suite, refreshments & dedicated assistant",
    },
  ];

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum AMNA Premier Beauty Atelier! I would like to book:\n• Service: ${service.name}\n• Starting Price: ${formatPrice(
      service.pricePKR,
      service.priceUSD,
      currency
    )}\n• Location: Kasur\nPlease share available slots.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0A09] text-[#F5EFE6]">
      <Navbar currency={currency} onCurrencyChange={setCurrency} />

      <main className="flex-1 pt-28">
        {/* 1. 50/50 Editorial Split Hero (Text Left, Tall Portrait Right) */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C8A262] hover:text-[#E5C787] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home &amp; Services</span>
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Title, Price, Duration, Description, CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block rounded-full border border-[#C8A262]/40 bg-[#16120F] px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#E5C787]">
                  {categoryLabel}
                </span>
                {service.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A262]/15 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C787]">
                    <Sparkles className="h-3 w-3" />
                    {service.badge}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F8F4EE] font-normal">
                {service.name}
              </h1>

              {/* Price & Duration Row */}
              <div className="space-y-1 pt-1">
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#E5C787]">
                  {service.priceLabel ??
                    `From ${formatPrice(
                      service.pricePKR,
                      service.priceUSD,
                      currency
                    )}`}
                </p>
                <p className="inline-flex items-center gap-1.5 text-sm text-[#9E9285]">
                  <Clock className="h-4 w-4 text-[#C8A262]" />
                  <span>{service.duration}</span>
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#C9BDAF] leading-relaxed font-light max-w-xl">
                {service.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`https://wa.me/923228482860?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0C0A09] shadow-[0_12px_35px_rgba(200,162,98,0.3)] hover:shadow-[0_16px_45px_rgba(200,162,98,0.45)] transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book This Service</span>
                </a>

                <Link
                  href="/#booking"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/45 bg-[#151210] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5EFE6] hover:border-[#E5C787] hover:bg-[#1E1915] transition-all"
                >
                  <span>Reserve via Form</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Single Tall Editorial Portrait */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#C8A262]/45 bg-[#16120F] aspect-[4/5] max-h-[680px] w-full shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/55 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Gold-Bordered Partner Brand Strip */}
        <div className="border-y border-[#C8A262]/25 bg-[#120F0D] py-5 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 sm:gap-16 px-6">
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

        {/* 3. Warm Alabaster Band: Payment Tiers + What We Do + Work Pictures */}
        <section className="bg-[#F8F4EE] text-[#171310] py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
            {/* Full Payment & Checklist Split */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: What We Do Checklist */}
              <div className="lg:col-span-6 rounded-3xl border border-[#171310]/10 bg-white/90 p-7 sm:p-10 shadow-[0_14px_40px_rgba(23,19,16,0.05)] space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6B32] font-semibold">
                    Service Breakdown
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#171310] mt-1">
                    What We Do in This{" "}
                    <span className="italic text-[#8C6B32]">Service</span>
                  </h2>
                </div>

                <ul className="space-y-4">
                  {service.whatsIncluded.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-[#3A322B]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C8A262]/20 text-[#8C6B32]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#171310]/10 text-sm">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#8C6B32] font-semibold">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Formulations</span>
                    </p>
                    <p className="text-[#4A4138]">{service.productsUsed}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#8C6B32] font-semibold">
                      <MapPin className="h-4 w-4" />
                      <span>Ideal For</span>
                    </p>
                    <p className="text-[#4A4138]">{service.idealFor}</p>
                  </div>
                </div>
              </div>

              {/* Right: Complete Payment & Artist Tiers */}
              <div className="lg:col-span-6 rounded-3xl border border-[#C8A262]/35 bg-[#151210] text-[#F5EFE6] p-7 sm:p-10 shadow-[0_20px_50px_rgba(23,19,16,0.12)] space-y-6">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E5C787] font-semibold">
                    <CreditCard className="h-3.5 w-3.5 text-[#C8A262]" />
                    <span>Payment &amp; Artist Packages</span>
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F8F4EE] mt-1">
                    Transparent{" "}
                    <span className="italic text-[#E5C787]">Pricing</span>
                  </h2>
                </div>

                <div className="divide-y divide-[#C8A262]/15">
                  {paymentTiers.map((tier) => (
                    <div
                      key={tier.name}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-serif text-xl text-[#F8F4EE]">
                          {tier.name}
                        </p>
                        <p className="text-xs text-[#A99D90] mt-0.5">
                          {tier.note}
                        </p>
                      </div>
                      <span className="shrink-0 font-serif text-2xl font-semibold text-[#E5C787]">
                        {formatPrice(tier.pricePKR, tier.priceUSD, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#C8A262]/20 bg-[#1D1814] p-4 text-xs text-[#C9BDAF] leading-relaxed">
                  <strong className="text-[#E5C787]">Payment Methods:</strong>{" "}
                  Cash at Kasur Atelier, Bank Transfer, JazzCash &amp; EasyPaisa.
                  30% advance confirms Bridal &amp; VIP slots.
                </div>
              </div>
            </div>

            {/* Work Pictures Gallery ("Our Work in This Service") */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6B32] font-semibold">
                  Visual Portfolio
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#171310]">
                  Our Work in{" "}
                  <span className="italic text-[#8C6B32]">{categoryLabel}</span>
                </h2>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                {workGallery.map((pic) => (
                  <div
                    key={pic.caption}
                    className="group relative overflow-hidden rounded-2xl border border-[#171310]/10 bg-white aspect-[4/5] shadow-md"
                  >
                    <img
                      src={pic.src}
                      alt={pic.caption}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/85 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-4 right-4 font-serif text-lg text-[#F8F4EE]">
                      {pic.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Related Services */}
          {relatedServices.length > 0 && (
            <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 mt-16 border-t border-[#171310]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6B32] font-semibold">
                    Explore More
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#171310] mt-1">
                    More in{" "}
                    <span className="italic text-[#8C6B32]">
                      {categoryLabel}
                    </span>
                  </h2>
                </div>
                <Link
                  href="/#services"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#171310] hover:text-[#8C6B32]"
                >
                  View Full Menu →
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/services/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#171310]/10 bg-white/90 p-6 transition-all duration-300 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:border-[#C8A262] hover:shadow-lg"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[#171310] group-hover:text-[#8C6B32] transition-colors mb-2">
                        {rel.name}
                      </h3>
                      <p className="text-sm text-[#5C5248] line-clamp-2 mb-5">
                        {rel.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#171310]/10">
                      <span className="font-serif text-xl font-semibold text-[#8C6B32]">
                        {rel.priceLabel ??
                          `From ${formatPrice(rel.pricePKR, rel.priceUSD, currency)}`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#171310] group-hover:text-[#8C6B32]">
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
