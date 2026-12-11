import Link from "next/link";
import { Sparkles, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080706] text-[#B8AC9F] border-t border-[#C8A262]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A262]/40 bg-[#C8A262]/10 text-[#E5C787]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="font-serif text-2xl tracking-[0.26em] text-[#F8F4EE]">
              AMNA
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#8E8275]">
            Premier Beauty Parlour &amp; Bridal Atelier. Crafting timeless
            bridal radiance, glass-skin rituals, and couture hair artistry.
          </p>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E5C787] mb-4">
            Explore
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link href="/#services" className="hover:text-[#F8F4EE]">
                Signature Services
              </Link>
            </li>
            <li>
              <Link href="/#bridal" className="hover:text-[#F8F4EE]">
                Bridal Atelier
              </Link>
            </li>
            <li>
              <Link href="/#gallery" className="hover:text-[#F8F4EE]">
                Editorial Lookbook
              </Link>
            </li>
            <li>
              <Link href="/#booking" className="hover:text-[#F8F4EE]">
                Private Booking
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E5C787] mb-4">
            Flagship Suites
          </h4>
          <ul className="space-y-2.5 text-xs text-[#8E8275]">
            <li>AMNA Premier Beauty Atelier, Main Boulevard, Kasur</li>
            <li>Private Bridal &amp; VIP Suites, Kasur</li>
            <li>Tue – Sun: 11:00 AM – 8:30 PM</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#E5C787] mb-4">
            Concierge
          </h4>
          <div className="space-y-3 text-xs">
            <a
              href="tel:+923228482860"
              className="flex items-center gap-2 hover:text-[#F8F4EE]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A262]" />
              <span>+92 322 848 2860</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F8F4EE]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 text-[#C8A262]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@amna.atelier</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#C8A262]/10 pt-6 pb-24 lg:pb-6 px-5 text-center text-[11px] tracking-[0.18em] uppercase text-[#6D6358]">
        © {new Date().getFullYear()} AMNA Premier Beauty Atelier. All Rights Reserved.
      </div>

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href="https://wa.me/923228482860?text=Assalam-o-Alaikum%20AMNA%20Premier%20Beauty%20Atelier!%20I%20would%20like%20to%20inquire%20about%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AMNA WhatsApp Concierge"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-[#C8A262]/50 bg-[#14110F]/95 backdrop-blur-md px-4 py-3 text-xs font-medium text-[#E5C787] shadow-[0_12px_35px_rgba(0,0,0,0.65)] hover:bg-[#C8A262] hover:text-[#0C0A09] transition-all"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline tracking-[0.14em] uppercase">
          WhatsApp Concierge
        </span>
      </a>
    </footer>
  );
}
