"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/parlourData";

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="py-24 sm:py-28 bg-[#F8F4EE] text-[#171310]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C6B32] font-semibold">
            Client Love Notes
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#171310]">
            Words from Our <span className="italic text-[#8C6B32]">Brides &amp; Muses</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#171310]/10 bg-white/85 p-8 shadow-[0_12px_35px_rgba(23,19,16,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#C8A262]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C8A262] text-[#C8A262]"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#C8A262]/40" />
                </div>

                <p className="font-serif text-xl leading-relaxed text-[#26201B] italic mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#171310]/10">
                <p className="text-sm font-semibold text-[#171310]">
                  {review.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6B32] mt-0.5">
                  {review.service}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
