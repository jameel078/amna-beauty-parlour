"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ArrowUpRight, Sparkles, Plus, Minus } from "lucide-react";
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

interface FeaturedOffering {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  prompt: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  items: { name: string; detail: string; pricePKR: number; priceUSD: number }[];
}

const FEATURED_OFFERINGS: FeaturedOffering[] = [
  {
    id: "makeup-offerings",
    eyebrow: "Makeup Offerings",
    title: "Glamour, Perfected Just For You",
    subtitle:
      "Whether it is your Barat, Walima, or an intimate family celebration, our artists craft luminous, camera-ready looks tailored to your features.",
    prompt: "Let us create a look that perfectly matches your style and occasion.",
    ctaLabel: "Explore Makeup Offers",
    ctaHref: "/services/signature-walima-makeup",
    image: "/images/bridal-glam.jpg",
    imageAlt: "AMNA Signature Bridal Makeup",
    items: [
      {
        name: "Signature Barat / Nikkah",
        detail: "Master Director airbrush bridal makeup, couture hair & jewelry setting.",
        pricePKR: 95000,
        priceUSD: 345,
      },
      {
        name: "Signature Walima",
        detail: "Soft editorial reception glamour with glass-skin glow & sculpted waves.",
        pricePKR: 75000,
        priceUSD: 272,
      },
      {
        name: "Signature Engagement",
        detail: "Ethereal rose-gold radiance, feathered lashes & dupatta pinning.",
        pricePKR: 42000,
        priceUSD: 152,
      },
      {
        name: "Signature Mehndi",
        detail: "Sun-kissed bronze glow, kohl-rimmed eyes & fresh floral hair styling.",
        pricePKR: 38000,
        priceUSD: 138,
      },
    ],
  },
  {
    id: "spa-serenity",
    eyebrow: "SPA Serenity",
    title: "Relax, Rejuvenate, Renew",
    subtitle:
      "Step into quiet luxury with therapist-led facials, diamond micro-exfoliation, and holistic body rituals designed for instant radiance.",
    prompt: "Let us pamper you with spa treatments that restore your natural glow.",
    ctaLabel: "Explore Spa Offers",
    ctaHref: "/services/spa-facials",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    imageAlt: "AMNA Luxury Facial & Spa Ritual",
    reverse: true,
    items: [
      {
        name: "Power Bright Diamond Glow Facial",
        detail: "Diamond exfoliation, ultrasonic pore refinement & 24K gold mask.",
        pricePKR: 22000,
        priceUSD: 80,
      },
      {
        name: "Hydra-Luxe Oxygen Infusion",
        detail: "Hyperbaric oxygen & hyaluronic peptide boost with zero downtime.",
        pricePKR: 16500,
        priceUSD: 60,
      },
      {
        name: "Holistic Healing Full Body Massage",
        detail: "Warm aromatherapy oil therapy to melt tension & restore circulation.",
        pricePKR: 14500,
        priceUSD: 52,
      },
    ],
  },
  {
    id: "hair-solutions",
    eyebrow: "Hair Solutions",
    title: "Revitalize Your Hair Game",
    subtitle:
      "From precision senior-stylist cuts and silk blowouts to dimensional French balayage and deep-repair keratin protein therapy.",
    prompt: "Discover expert hair artistry tailored to protect and elevate every strand.",
    ctaLabel: "Explore Hair Offers",
    ctaHref: "/services/hair-colour-highlights",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "AMNA Hair Couture & Balayage",
    items: [
      {
        name: "Senior Stylist Cut & Silk Blowdry",
        detail: "Precision tailored haircut, detox cleanse & bouncy Hollywood finish.",
        pricePKR: 4500,
        priceUSD: 16,
      },
      {
        name: "French Balayage & Highlights",
        detail: "Hand-painted sun-lit dimension with Olaplex bond reconstruction.",
        pricePKR: 28000,
        priceUSD: 102,
      },
      {
        name: "Botox & Keratin Protein Therapy",
        detail: "Formaldehyde-free smoothing ritual for mirror-like, frizz-free shine.",
        pricePKR: 34000,
        priceUSD: 124,
      },
    ],
  },
];

export function ServicesSection({
  currency,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "favorites" | (typeof SERVICE_CATEGORIES)[number]["id"]
  >("all");
  const [expandedItem, setExpandedItem] = useState<string | null>(
    "Signature Barat / Nikkah"
  );

  const filteredServices =
    activeCategory === "all"
      ? SERVICES
      : activeCategory === "favorites"
      ? SERVICES.filter((item) => Boolean(item.badge))
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[#F8F4EE] text-[#171310]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Part 1: 3 Alternating 50/50 Featured Category Showcases */}
        <div className="space-y-20 sm:space-y-24 mb-24 sm:mb-28">
          {FEATURED_OFFERINGS.map((block) => (
            <div key={block.id} className="space-y-10">
              {/* Centered Category Header */}
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#8C6B32] font-semibold">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{block.eyebrow}</span>
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#171310] leading-tight">
                  {block.title}
                </h2>
                <p className="text-sm sm:text-base text-[#5C5248] leading-relaxed">
                  {block.subtitle}
                </p>
              </div>

              {/* 50/50 Split Content + Photo */}
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Text + Expandable + Accordion List */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    block.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="divide-y divide-[#171310]/12 border-y border-[#171310]/12">
                    {block.items.map((item) => {
                      const isOpen = expandedItem === item.name;
                      return (
                        <div key={item.name} className="py-3.5">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedItem(isOpen ? null : item.name)
                            }
                            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                          >
                            <span className="font-serif text-xl sm:text-2xl text-[#171310] group-hover:text-[#8C6B32] transition-colors">
                              {item.name}
                            </span>
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#8C6B32]/40 text-[#8C6B32] group-hover:bg-[#8C6B32] group-hover:text-white transition-colors">
                              {isOpen ? (
                                <Minus className="h-3.5 w-3.5" />
                              ) : (
                                <Plus className="h-3.5 w-3.5" />
                              )}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="mt-2.5 pr-8 space-y-2">
                              <p className="text-sm text-[#5C5248] leading-relaxed">
                                {item.detail}
                              </p>
                              <div className="flex items-center justify-between pt-1">
                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6B32]">
                                  From{" "}
                                  {formatPrice(
                                    item.pricePKR,
                                    item.priceUSD,
                                    currency
                                  )}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onSelectService(item.name)}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171310] hover:text-[#8C6B32] cursor-pointer"
                                >
                                  <span>Book This</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-sm italic text-[#6D6257] pt-1">
                    {block.prompt}
                  </p>

                  <Link
                    href={block.ctaHref}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#171310] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F4EE] hover:bg-[#8C6B32] transition-colors"
                  >
                    <span>{block.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Editorial Photo */}
                <div
                  className={`lg:col-span-6 ${
                    block.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#C8A262]/35 bg-[#EAE2D6] aspect-[4/3] sm:aspect-[5/4] shadow-[0_24px_60px_rgba(23,19,16,0.12)]">
                    <img
                      src={block.image}
                      alt={block.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: "Our Menu — All Our Services" 3-Column Card Grid */}
        <div className="pt-12 border-t border-[#171310]/10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C6B32] font-semibold">
              Our Menu
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#171310]">
              All Our <span className="italic text-[#8C6B32]">Services</span>
            </h2>
            <div className="mx-auto h-0.5 w-14 bg-[#C8A262]" />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-[#171310] text-[#F8F4EE] shadow-md"
                  : "bg-[#EFE8DD] text-[#5C5248] hover:bg-[#E4DACB] hover:text-[#171310]"
              }`}
            >
              All Services
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("favorites")}
              className={`rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-all cursor-pointer ${
                activeCategory === "favorites"
                  ? "bg-[#171310] text-[#E5C787] shadow-md"
                  : "bg-[#C8A262]/20 text-[#8C6B32] hover:bg-[#C8A262]/30"
              }`}
            >
              ★ Client Favorites
            </button>
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-all cursor-pointer ${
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

          {/* 3-Column Rounded Service Menu Cards (Entire Card Clickable + Smooth Hover Zoom) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#171310]/10 bg-white/90 p-6 sm:p-7 transition-all duration-300 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:border-[#C8A262] hover:shadow-[0_22px_50px_rgba(23,19,16,0.12)]"
              >
                <div>
                  {service.badge && (
                    <span className="inline-block mb-2.5 rounded-full bg-[#C8A262]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6B32]">
                      {service.badge}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl text-[#171310] leading-snug mb-2 group-hover:text-[#8C6B32] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#5C5248] leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#171310]/10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-xl font-semibold text-[#8C6B32]">
                      {service.priceLabel ??
                        `From ${formatPrice(
                          service.pricePKR,
                          service.priceUSD,
                          currency
                        )}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#756A5E]">
                      <Clock className="h-3.5 w-3.5 text-[#8C6B32]" />
                      {service.duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171310] group-hover:text-[#8C6B32] transition-colors">
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelectService(service.name);
                      }}
                      className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C6B32] hover:text-[#171310] transition-colors cursor-pointer"
                    >
                      Quick Book
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
