"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { SERVICES, BRIDAL_PACKAGES } from "@/data/parlourData";

interface BookingSectionProps {
  preselectedService: string;
}

const TIME_SLOTS = ["11:00 AM", "01:30 PM", "04:00 PM", "06:30 PM"];
const ARTIST_TIERS = [
  "Master Creative Director",
  "Senior Bridal Specialist",
  "Senior Hair & Skin Artist",
];
const BRANCHES = [
  "Lahore — Gulberg III Flagship",
  "Karachi — Clifton Block 4 Suite",
];

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const [selectedService, setSelectedService] = useState(
    preselectedService || BRIDAL_PACKAGES[1].name
  );
  const [artistTier, setArtistTier] = useState(ARTIST_TIERS[0]);
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setBookingRef(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `AMN-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(randomCode);
  };

  const whatsappMessage = encodeURIComponent(
    `Assalam-o-Alaikum AMNA Concierge! I would like to confirm my reservation (${
      bookingRef ?? "New Request"
    }):\n• Name: ${name || "Guest"}\n• Service: ${selectedService}\n• Artist: ${artistTier}\n• Branch: ${branch}\n• Date & Time: ${
      date || "Flexible"
    } at ${timeSlot}\n• Notes: ${notes || "None"}`
  );

  return (
    <section
      id="booking"
      className="relative py-24 sm:py-28 bg-[#0C0A09] text-[#F5EFE6] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[480px] w-[480px] rounded-full bg-[#C8A262]/10 blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/30 bg-[#16120F] px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A262]" />
            <span>Private Concierge</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
            Reserve Your{" "}
            <span className="italic text-[#E5C787]">Private Suite</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B5A99B] leading-relaxed">
            Whether you are preparing for your Barat, scheduling a 24K Gold
            glass-skin facial, or booking a signature blowout, our concierge
            confirms every slot personally.
          </p>

          <div className="space-y-4 pt-4 border-t border-[#C8A262]/15">
            <div className="flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-[#C8A262] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-[#F5EFE6]">
                  Flagship Ateliers
                </p>
                <p className="text-xs text-[#9E9285] mt-0.5">
                  24-B MM Alam Road, Gulberg III, Lahore · Boat Basin, Clifton
                  Block 4, Karachi
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="h-5 w-5 text-[#C8A262] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-[#F5EFE6]">
                  Atelier Hours
                </p>
                <p className="text-xs text-[#9E9285] mt-0.5">
                  Tuesday – Sunday · 11:00 AM to 8:30 PM (Early bridal slots
                  available on request)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Booking Form / Confirmation Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#C8A262]/25 bg-[#14110F]/95 p-5 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.6)]">
            {bookingRef ? (
              <div className="text-center py-6 space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C8A262]/15 border border-[#C8A262]/40 text-[#E5C787]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#C8A262]">
                    Reservation Request Received · {bookingRef}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#F8F4EE]">
                    We Look Forward to Welcoming You, {name}
                  </h3>
                </div>

                <div className="mx-auto max-w-md rounded-2xl border border-[#C8A262]/20 bg-[#1B1714] p-5 text-left text-sm space-y-2 text-[#D8CFC2]">
                  <p>
                    <span className="text-[#9C8F82]">Service:</span>{" "}
                    <strong className="text-[#F8F4EE]">{selectedService}</strong>
                  </p>
                  <p>
                    <span className="text-[#9C8F82]">Artist Tier:</span>{" "}
                    {artistTier}
                  </p>
                  <p>
                    <span className="text-[#9C8F82]">Branch:</span> {branch}
                  </p>
                  <p>
                    <span className="text-[#9C8F82]">Schedule:</span>{" "}
                    {date || "To be finalized"} · {timeSlot}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <a
                    href={`https://wa.me/923228482860?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0C0A09] shadow-lg hover:shadow-[0_0_30px_rgba(200,162,98,0.4)] transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Confirm via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setBookingRef(null)}
                    className="rounded-full border border-[#C8A262]/35 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#D8CFC2] hover:text-[#F8F4EE] cursor-pointer"
                  >
                    Book Another Session
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      Select Service or Bridal Suite
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#E5C787] focus:outline-none"
                    >
                      <optgroup label="Bridal Couture Suites">
                        {BRIDAL_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.name}>
                            {pkg.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Signature Salon Services">
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      Artist Tier
                    </label>
                    <select
                      value={artistTier}
                      onChange={(e) => setArtistTier(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#E5C787] focus:outline-none"
                    >
                      {ARTIST_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      Preferred Atelier Branch
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#E5C787] focus:outline-none"
                    >
                      {BRANCHES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full min-w-0 rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#E5C787] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-xl py-2.5 px-3 text-xs font-medium transition-all cursor-pointer ${
                          timeSlot === slot
                            ? "bg-[#C8A262] text-[#0C0A09] font-semibold"
                            : "border border-[#C8A262]/25 bg-[#1C1815] text-[#D8CFC2] hover:border-[#C8A262]/60"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ayesha Siddiqui"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6E6358] focus:border-[#E5C787] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6E6358] focus:border-[#E5C787] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#C8A262] mb-2">
                    Special Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Skin sensitivities, outfit color, or trial request..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A262]/25 bg-[#1C1815] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6E6358] focus:border-[#E5C787] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] py-4 px-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#0C0A09] shadow-[0_12px_35px_rgba(200,162,98,0.28)] hover:shadow-[0_16px_45px_rgba(200,162,98,0.45)] transition-all cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Request Private Appointment</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
