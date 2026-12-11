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
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  formatPrice,
  type Currency,
  type ServiceItem,
} from "@/data/parlourData";

interface ServiceDetailClientProps {
  service: ServiceItem;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const [currency, setCurrency] = useState<Currency>("PKR");

  const categoryLabel =
    SERVICE_CATEGORIES.find((c) => c.id === service.category)?.label ??
    service.category;

  const relatedServices = SERVICES.filter(
    (item) => item.category === service.category && item.id !== service.id
  ).slice(0, 3);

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

      <main className="flex-1 pt-28 pb-20">
        {/* Top Obsidian Header Band */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C8A262] hover:text-[#E5C787] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Side: Editorial Service Image */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#C8A262]/45 bg-[#16120F] aspect-[4/5] shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-block rounded-full border border-[#C8A262]/40 bg-[#0C0A09]/75 backdrop-blur-md px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#E5C787]">
                    {categoryLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Full Service Details, Pricing & Inclusions */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                {service.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A262]/35 bg-[#C8A262]/15 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5C787]">
                    <Sparkles className="h-3 w-3" />
                    {service.badge}
                  </span>
                )}

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#F8F4EE]">
                  {service.name}
                </h1>

                <p className="text-base sm:text-lg text-[#C4B8AA] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Price & Duration Card */}
              <div className="grid sm:grid-cols-2 gap-4 rounded-2xl border border-[#C8A262]/30 bg-[#151210] p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E9285] mb-1">
                    Starting Investment
                  </p>
                  <p className="font-serif text-3xl sm:text-4xl text-[#E5C787]">
                    From{" "}
                    {formatPrice(service.pricePKR, service.priceUSD, currency)}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#C8A262]/15 sm:pl-6 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E9285] mb-1">
                    Session Duration
                  </p>
                  <p className="inline-flex items-center gap-2 text-lg text-[#F8F4EE] font-medium">
                    <Clock className="h-4 w-4 text-[#C8A262]" />
                    <span>{service.duration}</span>
                  </p>
                </div>
              </div>

              {/* What's Included Checklist */}
              <div className="rounded-3xl border border-[#C8A262]/20 bg-[#13100E] p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#F8F4EE]">
                  What We Do in This{" "}
                  <span className="italic text-[#E5C787]">Service</span>
                </h2>

                <ul className="space-y-3.5">
                  {service.whatsIncluded.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#DDD4C8]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8A262]/20 text-[#E5C787]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Luxury Standards & Suitability */}
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl border border-[#C8A262]/15 bg-[#151210] p-5 space-y-1.5">
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C8A262]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Formulations Used</span>
                  </p>
                  <p className="text-[#D8CFC2]">{service.productsUsed}</p>
                </div>

                <div className="rounded-2xl border border-[#C8A262]/15 bg-[#151210] p-5 space-y-1.5">
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C8A262]">
                    <MapPin className="h-4 w-4" />
                    <span>Ideal For · Kasur Atelier</span>
                  </p>
                  <p className="text-[#D8CFC2]">{service.idealFor}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`https://wa.me/923228482860?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0C0A09] shadow-[0_12px_35px_rgba(200,162,98,0.3)] hover:shadow-[0_16px_45px_rgba(200,162,98,0.45)] transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book on WhatsApp</span>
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
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="bg-[#F8F4EE] text-[#171310] py-20 mt-10">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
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
                    className="group flex flex-col justify-between rounded-2xl border border-[#171310]/10 bg-white/85 p-6 transition-all hover:border-[#C8A262] hover:shadow-lg"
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
                        From{" "}
                        {formatPrice(rel.pricePKR, rel.priceUSD, currency)}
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
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
