"use client";

import { useState } from "react";
import { X, Expand, Sparkles } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/parlourData";

const FILTERS = ["All", "Bridal", "Editorial", "Hair", "Sanctuary"] as const;

export function GallerySection() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      className="py-24 sm:py-28 bg-[#13100E] text-[#F5EFE6] border-t border-[#C8A262]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A262]" />
              <span>Editorial Lookbook</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
              Inside the{" "}
              <span className="italic text-[#E5C787]">AMNA</span> Portfolio
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  activeFilter === filter
                    ? "bg-[#C8A262] text-[#0C0A09] font-semibold"
                    : "border border-[#C8A262]/25 text-[#B9ADA0] hover:border-[#C8A262]/60 hover:text-[#F5EFE6]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative overflow-hidden rounded-2xl border border-[#C8A262]/20 bg-[#1B1714] aspect-[4/5] text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0C0A09]/60 backdrop-blur-md border border-[#C8A262]/40 text-[#E5C787] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E5C787] mb-1">
                  {item.category} · {item.artist}
                </p>
                <h3 className="font-serif text-2xl text-[#F8F4EE]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#C5B9AB] mt-1.5 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#C8A262]/40 bg-[#14110F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-[#F5EFE6] hover:text-[#E5C787] cursor-pointer"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/5] bg-[#1C1714]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center space-y-4">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A262]">
                  {selectedItem.category}
                </span>
                <h3 className="font-serif text-3xl text-[#F8F4EE]">
                  {selectedItem.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[#A99D90]">
                  {selectedItem.artist}
                </p>
                <p className="text-sm text-[#D6CCC0] leading-relaxed pt-2 border-t border-[#C8A262]/15">
                  {selectedItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
