"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Atelier3DVideo } from "@/components/Atelier3DVideo";
import { BridalTrioShowcase } from "@/components/BridalTrioShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { BridalSection } from "@/components/BridalSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import type { Currency } from "@/data/parlourData";

export default function Home() {
  const [currency, setCurrency] = useState<Currency>("PKR");
  const [selectedService, setSelectedService] = useState<string>("");

  const handleSelectAndScroll = (serviceName: string) => {
    setSelectedService(serviceName);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currency={currency} onCurrencyChange={setCurrency} />
      <main className="flex-1">
        <Hero />
        <Atelier3DVideo />
        <BridalTrioShowcase />
        <ServicesSection
          currency={currency}
          onSelectService={handleSelectAndScroll}
        />
        <BridalSection
          currency={currency}
          onSelectPackage={handleSelectAndScroll}
        />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection
          key={selectedService || "default"}
          preselectedService={selectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
