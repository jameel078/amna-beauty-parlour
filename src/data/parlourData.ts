export type Currency = "PKR" | "USD";

export interface ServiceItem {
  id: string;
  name: string;
  category: "makeup" | "hair" | "skin" | "nails" | "aesthetics";
  duration: string;
  pricePKR: number;
  priceUSD: number;
  description: string;
  badge?: string;
}

export interface BridalPackage {
  id: string;
  tier: string;
  name: string;
  subtitle: string;
  pricePKR: number;
  priceUSD: number;
  featured?: boolean;
  includes: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Bridal" | "Editorial" | "Hair" | "Sanctuary";
  artist: string;
  image: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  quote: string;
  rating: number;
}

export const PARTNER_BRANDS = [
  "DIOR BEAUTY",
  "CHARLOTTE TILBURY",
  "NARS",
  "ARMANI BEAUTY",
  "M·A·C",
  "GUINOT PARIS",
  "OLAPLEX",
  "L'ORÉAL PROFESSIONNEL",
];

export const SERVICE_CATEGORIES = [
  { id: "makeup", label: "Signature Makeup" },
  { id: "hair", label: "Hair Couture" },
  { id: "skin", label: "Skin & Spa" },
  { id: "nails", label: "Nails & Lounge" },
  { id: "aesthetics", label: "AMNA Aesthetics" },
] as const;

export const SERVICES: ServiceItem[] = [
  // Makeup
  {
    id: "mk-1",
    name: "AMNA Signature Soft Glam",
    category: "makeup",
    duration: "90 mins",
    pricePKR: 18500,
    priceUSD: 68,
    badge: "Most Requested",
    description:
      "Luminous airbrushed skin, feathered brows, champagne shimmer eyes, and custom-fitted faux mink lashes.",
  },
  {
    id: "mk-2",
    name: "Senior Artist Party Makeup",
    category: "makeup",
    duration: "105 mins",
    pricePKR: 25000,
    priceUSD: 90,
    description:
      "High-definition sculpted glam with luxury Dior & Charlotte Tilbury prep, tailored for evening galas and events.",
  },
  {
    id: "mk-3",
    name: "Engagement & Nikkah Dewy Look",
    category: "makeup",
    duration: "2 hrs",
    pricePKR: 42000,
    priceUSD: 152,
    badge: "Client Favorite",
    description:
      "Ethereal rose-gold radiance, petal-soft lip stain, intricate hair styling, and dupatta pinning.",
  },
  {
    id: "mk-4",
    name: "Signature Mehndi & Mayoun Glam",
    category: "makeup",
    duration: "2 hrs",
    pricePKR: 38000,
    priceUSD: 138,
    description:
      "Sun-kissed bronze glow, kohl-rimmed eyes, fresh floral hair setting, and vibrant festive lip finish.",
  },
  {
    id: "mk-5",
    name: "Signature Walima Couture",
    category: "makeup",
    duration: "3 hrs",
    pricePKR: 75000,
    priceUSD: 272,
    description:
      "Soft editorial reception glamour with glass-skin luminosity, sculpted waves, and gown/veil pinning.",
  },
  {
    id: "mk-6",
    name: "Private 1-on-1 Self-Makeup Masterclass",
    category: "makeup",
    duration: "2.5 hrs",
    pricePKR: 32000,
    priceUSD: 115,
    description:
      "Personalized vanity audit and hands-on technique session with our Senior Creative Director.",
  },

  // Hair
  {
    id: "hr-1",
    name: "Senior Stylist Cut & Silk Blowdry",
    category: "hair",
    duration: "60 mins",
    pricePKR: 4500,
    priceUSD: 16,
    description:
      "Precision tailored haircut, detoxifying scalp cleanse, and bouncy Hollywood waves or glass-straight finish.",
  },
  {
    id: "hr-2",
    name: "French Balayage & Highlights",
    category: "hair",
    duration: "3.5 hrs",
    pricePKR: 28000,
    priceUSD: 102,
    badge: "Olaplex Included",
    description:
      "Hand-painted sun-lit dimension, lowlights, or root touch-up with ammonia-free gloss toner and bond repair.",
  },
  {
    id: "hr-3",
    name: "Botox & Keratin Protein Therapy",
    category: "hair",
    duration: "3 hrs",
    pricePKR: 34000,
    priceUSD: 124,
    badge: "Deep Repair",
    description:
      "Formaldehyde-free smoothing and BTX protein ritual that restores damaged strands and eliminates frizz.",
  },
  {
    id: "hr-4",
    name: "One-Tone Hair Transformation & Extensions",
    category: "hair",
    duration: "2.5 hrs",
    pricePKR: 22000,
    priceUSD: 80,
    description:
      "Rich uniform luxury gloss colour paired with optional 100% real Remy hair volume extensions.",
  },

  // Skin & Spa
  {
    id: "sk-1",
    name: "Power Bright Diamond Glow Facial",
    category: "skin",
    duration: "75 mins",
    pricePKR: 22000,
    priceUSD: 80,
    badge: "Signature Ritual",
    description:
      "Diamond micro-exfoliation, ultrasonic pore refinement, 24K gold mask, and LED collagen therapy.",
  },
  {
    id: "sk-2",
    name: "Hydra-Luxe Oxygen Infusion",
    category: "skin",
    duration: "60 mins",
    pricePKR: 16500,
    priceUSD: 60,
    description:
      "Instant red-carpet hydration boost using hyperbaric oxygen and hyaluronic peptides for zero-downtime glow.",
  },
  {
    id: "sk-3",
    name: "Holistic Healing Full Body Massage",
    category: "skin",
    duration: "75 mins",
    pricePKR: 14500,
    priceUSD: 52,
    description:
      "Aromatherapy warm-oil massage releasing deep tension and restoring radiant circulation.",
  },
  {
    id: "sk-4",
    name: "Bridal Rose & Saffron Body Polisher",
    category: "skin",
    duration: "90 mins",
    pricePKR: 19500,
    priceUSD: 72,
    description:
      "Full-body exfoliation with Kashmiri saffron, warm almond oil wrap, and deeply relaxing steam therapy.",
  },

  // Nails & Lounge
  {
    id: "nl-1",
    name: "Russian BIAB Gel Manicure",
    category: "nails",
    duration: "75 mins",
    pricePKR: 7500,
    priceUSD: 28,
    badge: "Long-Wear",
    description:
      "Precision cuticle care, builder-gel strengthening overlay, and sheer neutral or chrome French finish.",
  },
  {
    id: "nl-2",
    name: "Champagne Rose Spa Pedicure",
    category: "nails",
    duration: "60 mins",
    pricePKR: 8500,
    priceUSD: 32,
    description:
      "Warm rose-petal soak, volcanic pumice exfoliation, paraffin velvet wrap, and reflexology foot massage.",
  },
  {
    id: "nl-3",
    name: "Custom Bridal Acrylics & 3D Pearl Art",
    category: "nails",
    duration: "105 mins",
    pricePKR: 12500,
    priceUSD: 46,
    description:
      "Tailored almond or coffin extensions with delicate gold leaf, micro-pearls, and glazed pearl chrome.",
  },
  {
    id: "nl-4",
    name: "Signature Mehndi & Threading Lounge",
    category: "nails",
    duration: "45 mins",
    pricePKR: 6500,
    priceUSD: 24,
    description:
      "Organic dark-stain bridal henna artistry alongside gentle brow shaping and full-face luxury waxing.",
  },

  // AMNA Aesthetics
  {
    id: "ae-1",
    name: "HIFU Non-Surgical Facelift",
    category: "aesthetics",
    duration: "60 mins",
    pricePKR: 35000,
    priceUSD: 126,
    badge: "Clinical Luxury",
    description:
      "High-intensity focused ultrasound lifting for jawline sculpting, collagen renewal, and firm contours.",
  },
  {
    id: "ae-2",
    name: "Pico Laser & Pigmentation Glow",
    category: "aesthetics",
    duration: "45 mins",
    pricePKR: 24000,
    priceUSD: 88,
    description:
      "Gentle picosecond toning to fade dark spots, refine texture, and reveal even-toned porcelain radiance.",
  },
  {
    id: "ae-3",
    name: "Microneedling & PRP Skin Rejuvenation",
    category: "aesthetics",
    duration: "60 mins",
    pricePKR: 26000,
    priceUSD: 94,
    badge: "Glass-Skin Boost",
    description:
      "Collagen induction paired with platelet-rich plasma or mesotherapy serums for luminous, youthful skin.",
  },
  {
    id: "ae-4",
    name: "Pain-Free Diode Laser Hair Removal",
    category: "aesthetics",
    duration: "45 mins",
    pricePKR: 15000,
    priceUSD: 55,
    description:
      "Ice-cooled multi-wavelength laser sessions safe for all skin tones with lasting silky smoothness.",
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: "pkg-nikkah",
    tier: "Tier I · Intimate Ceremony",
    name: "Nikkah & Mayoun Grace",
    subtitle: "Soft, sunlit radiance crafted for daytime photography and intimate vows.",
    pricePKR: 55000,
    priceUSD: 198,
    includes: [
      "Senior Artist Signature Dewy Makeup",
      "Custom Textured Hair & Fresh Floral Setting",
      "Dupatta & Jewelry Placement",
      "Pre-event Hydra-Glow Mini Prep",
      "Touch-up Lip & Setting Mist Kit",
    ],
  },
  {
    id: "pkg-barat",
    tier: "Tier II · Most Coveted",
    name: "The Royal Barat Couture",
    subtitle: "Full-scale luxury bridal transformation in our private VIP bridal suite.",
    pricePKR: 95000,
    priceUSD: 345,
    featured: true,
    includes: [
      "Master Director Airbrush Bridal Makeup",
      "Complimentary Makeup & Hair Trial Session",
      "Power Bright Diamond Facial (3 Days Prior)",
      "Couture Hair Architecture & Jewelry Setting",
      "Russian BIAB Bridal Nail Art & Spa Pedicure",
      "Dedicated Suite Assistant & Refreshments",
    ],
  },
  {
    id: "pkg-walima",
    tier: "Tier III · Evening Reception",
    name: "Walima & Reception Opulence",
    subtitle: "Modern editorial glamour with sculpted luminosity and Hollywood waves.",
    pricePKR: 75000,
    priceUSD: 272,
    includes: [
      "Master Artist Editorial Glam Makeup",
      "Sleek Chignon or Sculpted Waves",
      "Oxygen Infusion Pre-Makeup Prep",
      "Lash Customization & Body Luminizer",
      "Gown & Veil Pinning Assistance",
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Rose-Gold Barat Bride",
    category: "Bridal",
    artist: "Zoya Mehmood · Master Director",
    image: "/images/bridal-glam.jpg",
    caption: "Luminous glass skin, soft kohl definition, and hand-pinned ivory florals.",
  },
  {
    id: "gal-3",
    title: "Champagne Editorial Glow",
    category: "Editorial",
    artist: "Amina Tariq · Senior Makeup Artist",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    caption: "Weightless silk foundation paired with warm bronze lid shimmer.",
  },
  {
    id: "gal-4",
    title: "Sculpted Silk Waves",
    category: "Hair",
    artist: "Sana Raza · Head of Hair Couture",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
    caption: "High-gloss keratin finish with dimensional French balayage.",
  },
  {
    id: "gal-5",
    title: "Botanical Gold Ritual",
    category: "Sanctuary",
    artist: "AMNA Skin Atelier",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    caption: "24K gold serum infusion and sculpting lymphatic facial massage.",
  },
  {
    id: "gal-6",
    title: "Velvet Evening Couture",
    category: "Editorial",
    artist: "Zoya Mehmood · Master Director",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    caption: "Timeless winged liner, velvet rose lip, and radiant cheekbone highlight.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Hira & Zainab A.",
    service: "Royal Barat Bridal",
    quote:
      "I walked into AMNA feeling nervous about my Barat look, and walked out feeling like royalty. The makeup looked just as fresh at 2 AM as it did at 4 PM—zero caking, pure glow.",
    rating: 5,
  },
  {
    id: "t-2",
    name: "Maham Qureshi",
    service: "Power Bright Diamond Facial",
    quote:
      "The private suite alone feels like a five-star retreat. My skin had an instant glass-like radiance before my sister's Walima.",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Alishba Khan",
    service: "French Balayage & Silk Blowout",
    quote:
      "Finally a salon that understands healthy hair! Sana took the time to test my strands and gave me the most natural caramel dimension without any dryness.",
    rating: 5,
  },
];

export function formatPrice(
  pricePKR: number,
  priceUSD: number,
  currency: Currency
): string {
  if (currency === "PKR") {
    return `PKR ${pricePKR.toLocaleString("en-PK")}`;
  }
  return `$${priceUSD.toLocaleString("en-US")}`;
}
