export type Currency = "PKR" | "USD";

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  category: "makeup" | "hair" | "skin" | "nails" | "aesthetics";
  duration: string;
  pricePKR: number;
  priceUSD: number;
  description: string;
  image: string;
  whatsIncluded: string[];
  productsUsed: string;
  idealFor: string;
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

const IMG_BRIDAL = "/images/bridal-glam.jpg";
const IMG_MAKEUP =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80";
const IMG_EDITORIAL =
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80";
const IMG_HAIR =
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80";
const IMG_SPA =
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80";

export const SERVICES: ServiceItem[] = [
  // Makeup
  {
    id: "mk-1",
    slug: "amna-signature-soft-glam",
    name: "AMNA Signature Soft Glam",
    category: "makeup",
    duration: "90 mins",
    pricePKR: 18500,
    priceUSD: 68,
    badge: "Most Requested",
    image: IMG_EDITORIAL,
    productsUsed: "Dior Forever, Charlotte Tilbury, NARS & Huda Beauty",
    idealFor: "Dinners, birthdays, family gatherings & daytime events",
    description:
      "Luminous airbrushed skin, feathered brows, champagne shimmer eyes, and custom-fitted faux mink lashes.",
    whatsIncluded: [
      "Luxury hydrating skin prep & pore-blurring primer",
      "Weightless airbrush base matched to your exact undertone",
      "Soft champagne-bronze eye sculpting & feathered brows",
      "Custom-trimmed faux mink lash application",
      "Signature blowdry or soft waves styling",
    ],
  },
  {
    id: "mk-2",
    slug: "senior-artist-party-makeup",
    name: "Senior Artist Party Makeup",
    category: "makeup",
    duration: "105 mins",
    pricePKR: 25000,
    priceUSD: 90,
    image: IMG_MAKEUP,
    productsUsed: "Dior Backstage, Armani Luminous Silk & Charlotte Tilbury",
    idealFor: "Weddings, dholkis, bridesmaids & red-carpet evenings",
    description:
      "High-definition sculpted glam with luxury Dior & Charlotte Tilbury prep, tailored for evening galas and events.",
    whatsIncluded: [
      "Full skincare prep with hyaluronic glow serum",
      "HD camera-ready contour, blush & champagne highlight",
      "Custom smokey or shimmer eye look with winged liner",
      "Luxury mink lashes & 16-hour lock setting mist",
      "Hollywood waves, sleek straight, or half-up hair styling",
    ],
  },
  {
    id: "mk-3",
    slug: "engagement-nikkah-dewy-look",
    name: "Engagement & Nikkah Dewy Look",
    category: "makeup",
    duration: "2 hrs",
    pricePKR: 42000,
    priceUSD: 152,
    badge: "Client Favorite",
    image: IMG_BRIDAL,
    productsUsed: "Armani Luminous Silk, Dior, NARS & Hourglass",
    idealFor: "Nikkah ceremonies, daytime engagements & Baat Pakki",
    description:
      "Ethereal rose-gold radiance, petal-soft lip stain, intricate hair styling, and dupatta pinning.",
    whatsIncluded: [
      "Personalized bridal skin hydration & glow prep",
      "Soft rose-gold dewy makeup with waterproof finish",
      "Textured low bun, soft curls, or fresh floral hair setting",
      "Precision dupatta & jewelry placement",
      "Complimentary mini lip touch-up kit",
    ],
  },
  {
    id: "mk-4",
    slug: "signature-mehndi-mayoun-glam",
    name: "Signature Mehndi & Mayoun Glam",
    category: "makeup",
    duration: "2 hrs",
    pricePKR: 38000,
    priceUSD: 138,
    image: IMG_MAKEUP,
    productsUsed: "Charlotte Tilbury, NARS, M·A·C & Patrick Ta",
    idealFor: "Mehndi, Mayoun & Sangeet nights",
    description:
      "Sun-kissed bronze glow, kohl-rimmed eyes, fresh floral hair setting, and vibrant festive lip finish.",
    whatsIncluded: [
      "Sweat-resistant primer & warm bronzed complexion",
      "Kohl-defined eyes with warm gold lid shimmer",
      "Braided or cascading waves with fresh jasmine/gajray",
      "Dupatta, tikka & passaa pinning",
      "Long-wear matte or satin festive lip color",
    ],
  },
  {
    id: "mk-5",
    slug: "signature-walima-couture",
    name: "Signature Walima Couture",
    category: "makeup",
    duration: "3 hrs",
    pricePKR: 75000,
    priceUSD: 272,
    image: IMG_BRIDAL,
    productsUsed: "Dior, Armani, Charlotte Tilbury, Tom Ford & NARS",
    idealFor: "Walima receptions & evening bridal galas",
    description:
      "Soft editorial reception glamour with glass-skin luminosity, sculpted waves, and gown/veil pinning.",
    whatsIncluded: [
      "Master Artist editorial glass-skin bridal makeup",
      "Oxygen-infusion mini prep before foundation",
      "Sculpted Hollywood waves or architectural chignon",
      "Body luminizer for collarbone & arms",
      "Gown, veil & fine jewelry setting in private suite",
    ],
  },
  {
    id: "mk-6",
    slug: "self-makeup-masterclass",
    name: "Private 1-on-1 Self-Makeup Masterclass",
    category: "makeup",
    duration: "2.5 hrs",
    pricePKR: 32000,
    priceUSD: 115,
    image: IMG_EDITORIAL,
    productsUsed: "Full AMNA Luxury Vanity & Personalized Kit Review",
    idealFor: "Beginners, brides-to-be & makeup enthusiasts",
    description:
      "Personalized vanity audit and hands-on technique session with our Senior Creative Director.",
    whatsIncluded: [
      "Undertone & skin-type analysis",
      "Vanity audit of your existing products & brushes",
      "Half-face artist demo & half-face guided practice",
      "Day-to-night eye & contour transition techniques",
      "Custom luxury shopping list tailored to your budget",
    ],
  },

  // Hair
  {
    id: "hr-1",
    slug: "senior-stylist-cut-blowdry",
    name: "Senior Stylist Cut & Silk Blowdry",
    category: "hair",
    duration: "60 mins",
    pricePKR: 4500,
    priceUSD: 16,
    image: IMG_HAIR,
    productsUsed: "Kérastase, Olaplex & Moroccanoil",
    idealFor: "Fresh layers, face-framing bangs & bouncy volume",
    description:
      "Precision tailored haircut, detoxifying scalp cleanse, and bouncy Hollywood waves or glass-straight finish.",
    whatsIncluded: [
      "Face-shape & hair-density consultation",
      "Detoxifying salon wash & nourishing mask",
      "Precision cut, trim, or curtain bangs styling",
      "Heat-protectant silk blowout or bouncy curls",
      "Anti-frizz shine serum finish",
    ],
  },
  {
    id: "hr-2",
    slug: "french-balayage-highlights",
    name: "French Balayage & Highlights",
    category: "hair",
    duration: "3.5 hrs",
    pricePKR: 28000,
    priceUSD: 102,
    badge: "Olaplex Included",
    image: IMG_HAIR,
    productsUsed: "L'Oréal Professionnel, Olaplex No.1 & No.2",
    idealFor: "Sun-kissed dimension without harsh root regrowth",
    description:
      "Hand-painted sun-lit dimension, lowlights, or root touch-up with ammonia-free gloss toner and bond repair.",
    whatsIncluded: [
      "Strand elasticity test & custom shade mapping",
      "Hand-painted balayage or foil highlights",
      "Olaplex bond-building treatment mixed into formula",
      "Ammonia-free gloss toner for rich shine",
      "Silk blowout & styling",
    ],
  },
  {
    id: "hr-3",
    slug: "botox-keratin-protein-therapy",
    name: "Botox & Keratin Protein Therapy",
    category: "hair",
    duration: "3 hrs",
    pricePKR: 34000,
    priceUSD: 124,
    badge: "Deep Repair",
    image: IMG_HAIR,
    productsUsed: "Formaldehyde-Free Brazilian Keratin & BTX Complex",
    idealFor: "Frizzy, dry, chemically treated, or unruly hair",
    description:
      "Formaldehyde-free smoothing and BTX protein ritual that restores damaged strands and eliminates frizz.",
    whatsIncluded: [
      "Clarifying prep wash to open hair cuticles",
      "Keratin & amino-acid protein infusion",
      "Low-heat precision sealing for mirror smoothness",
      "Zero harsh fumes—safe & gentle formulation",
      "Aftercare sulfate-free maintenance guide",
    ],
  },
  {
    id: "hr-4",
    slug: "one-tone-hair-extensions",
    name: "One-Tone Hair Transformation & Extensions",
    category: "hair",
    duration: "2.5 hrs",
    pricePKR: 22000,
    priceUSD: 80,
    image: IMG_HAIR,
    productsUsed: "L'Oréal INOA Ammonia-Free & 100% Remy Hair",
    idealFor: "Full-head rich colour, grey coverage & instant volume",
    description:
      "Rich uniform luxury gloss colour paired with optional 100% real Remy hair volume extensions.",
    whatsIncluded: [
      "Root-to-tip ammonia-free gloss colour",
      "Deep moisture hair spa mask",
      "Custom shade-matched Remy hair extension fitting (optional)",
      "Seamless blending cut & luxury blowout",
    ],
  },

  // Skin & Spa
  {
    id: "sk-1",
    slug: "power-bright-diamond-facial",
    name: "Power Bright Diamond Glow Facial",
    category: "skin",
    duration: "75 mins",
    pricePKR: 22000,
    priceUSD: 80,
    badge: "Signature Ritual",
    image: IMG_SPA,
    productsUsed: "Guinot Paris, 24K Gold Leaf & Vitamin C Serums",
    idealFor: "Dullness, uneven tone & pre-bridal glass skin",
    description:
      "Diamond micro-exfoliation, ultrasonic pore refinement, 24K gold mask, and LED collagen therapy.",
    whatsIncluded: [
      "Double botanical cleanse & steam pore softening",
      "Diamond-tip micro-exfoliation & gentle extractions",
      "Lymphatic facial sculpting massage",
      "24K gold brightening sheet & LED light therapy",
      "SPF & peptide barrier seal",
    ],
  },
  {
    id: "sk-2",
    slug: "hydra-luxe-oxygen-infusion",
    name: "Hydra-Luxe Oxygen Infusion",
    category: "skin",
    duration: "60 mins",
    pricePKR: 16500,
    priceUSD: 60,
    image: IMG_SPA,
    productsUsed: "Hyaluronic Acid, Marine Collagen & Oxygen Mist",
    idealFor: "Instant red-carpet plumpness with zero redness",
    description:
      "Instant red-carpet hydration boost using hyperbaric oxygen and hyaluronic peptides for zero-downtime glow.",
    whatsIncluded: [
      "Aqua-peel hydro-dermabrasion",
      "Hyperbaric oxygen serum infusion",
      "Cooling cryo-globe lymphatic drainage",
      "Intensive hyaluronic jelly mask",
    ],
  },
  {
    id: "sk-3",
    slug: "holistic-healing-body-massage",
    name: "Holistic Healing Full Body Massage",
    category: "skin",
    duration: "75 mins",
    pricePKR: 14500,
    priceUSD: 52,
    image: IMG_SPA,
    productsUsed: "Warm Sweet Almond, Lavender & Rosehip Oils",
    idealFor: "Pre-wedding stress relief & deep muscle relaxation",
    description:
      "Aromatherapy warm-oil massage releasing deep tension and restoring radiant circulation.",
    whatsIncluded: [
      "Aromatic warm-towel foot welcome ritual",
      "Full-body Swedish & deep-tissue tension release",
      "Heated herbal compress along shoulders & neck",
      "Calming scalp & temple acupressure massage",
    ],
  },
  {
    id: "sk-4",
    slug: "bridal-rose-saffron-body-polisher",
    name: "Bridal Rose & Saffron Body Polisher",
    category: "skin",
    duration: "90 mins",
    pricePKR: 19500,
    priceUSD: 72,
    image: IMG_SPA,
    productsUsed: "Kashmiri Saffron, Damask Rose & Shea Butter",
    idealFor: "Bridal glow prep for velvety, even-toned skin",
    description:
      "Full-body exfoliation with Kashmiri saffron, warm almond oil wrap, and deeply relaxing steam therapy.",
    whatsIncluded: [
      "Full-body saffron & fine sugar-salt polish",
      "Warm aromatic steam infusion",
      "Nourishing rose-butter cocoon wrap",
      "Silky hydrating body milk finish",
    ],
  },

  // Nails & Lounge
  {
    id: "nl-1",
    slug: "russian-biab-gel-manicure",
    name: "Russian BIAB Gel Manicure",
    category: "nails",
    duration: "75 mins",
    pricePKR: 7500,
    priceUSD: 28,
    badge: "Long-Wear",
    image: IMG_EDITORIAL,
    productsUsed: "The GelBottle BIAB & Japanese E-File Care",
    idealFor: "3–4 weeks chip-free strength & clean cuticles",
    description:
      "Precision cuticle care, builder-gel strengthening overlay, and sheer neutral or chrome French finish.",
    whatsIncluded: [
      "Precision e-file Russian cuticle refinement",
      "Natural nail strengthening BIAB overlay",
      "Gel polish, glazed pearl, or micro-French finish",
      "Nourishing cuticle oil & hand massage",
    ],
  },
  {
    id: "nl-2",
    slug: "champagne-rose-spa-pedicure",
    name: "Champagne Rose Spa Pedicure",
    category: "nails",
    duration: "60 mins",
    pricePKR: 8500,
    priceUSD: 32,
    image: IMG_SPA,
    productsUsed: "Rose Bath Salts, Volcanic Pumice & Paraffin Wax",
    idealFor: "Soft heels, relaxation & polished toes",
    description:
      "Warm rose-petal soak, volcanic pumice exfoliation, paraffin velvet wrap, and reflexology foot massage.",
    whatsIncluded: [
      "Warm rose-petal & mineral soak",
      "Heel smoothing & sugar scrub exfoliation",
      "Warm paraffin wax hydration wrap",
      "Reflexology foot massage & gel/classic polish",
    ],
  },
  {
    id: "nl-3",
    slug: "custom-bridal-acrylics-pearl-art",
    name: "Custom Bridal Acrylics & 3D Pearl Art",
    category: "nails",
    duration: "105 mins",
    pricePKR: 12500,
    priceUSD: 46,
    image: IMG_BRIDAL,
    productsUsed: "Luxury Sculpted Acrylic, Gold Leaf & Micro-Pearls",
    idealFor: "Barat, Walima & Engagement hands",
    description:
      "Tailored almond or coffin extensions with delicate gold leaf, micro-pearls, and glazed pearl chrome.",
    whatsIncluded: [
      "Custom shape & length sculpting (almond/coffin/oval)",
      "24K gold leaf, pearl, or crystal nail art",
      "High-shine glazed chrome or matte topcoat",
      "Cuticle oil & velvet hand balm",
    ],
  },
  {
    id: "nl-4",
    slug: "signature-mehndi-threading-lounge",
    name: "Signature Mehndi & Threading Lounge",
    category: "nails",
    duration: "45 mins",
    pricePKR: 6500,
    priceUSD: 24,
    image: IMG_MAKEUP,
    productsUsed: "100% Organic Rajasthani Henna & Rica Italian Wax",
    idealFor: "Bridal henna, painless waxing & brow shaping",
    description:
      "Organic dark-stain bridal henna artistry alongside gentle brow shaping and full-face luxury waxing.",
    whatsIncluded: [
      "Chemical-free organic bridal mehndi cones",
      "Intricate Arabic or traditional bridal patterns",
      "Precision brow threading & mapping",
      "Soothing aloe & rosewater post-care",
    ],
  },

  // AMNA Aesthetics
  {
    id: "ae-1",
    slug: "hifu-non-surgical-facelift",
    name: "HIFU Non-Surgical Facelift",
    category: "aesthetics",
    duration: "60 mins",
    pricePKR: 35000,
    priceUSD: 126,
    badge: "Clinical Luxury",
    image: IMG_SPA,
    productsUsed: "Medical-Grade Focused Ultrasound System",
    idealFor: "Jawline sculpting, cheek lifting & double-chin tightening",
    description:
      "High-intensity focused ultrasound lifting for jawline sculpting, collagen renewal, and firm contours.",
    whatsIncluded: [
      "Clinical skin & contour assessment",
      "Deep SMAS-layer ultrasound lifting pass",
      "Collagen-stimulating peptide soothing mask",
      "Zero downtime—resume normal routine immediately",
    ],
  },
  {
    id: "ae-2",
    slug: "pico-laser-pigmentation-glow",
    name: "Pico Laser & Pigmentation Glow",
    category: "aesthetics",
    duration: "45 mins",
    pricePKR: 24000,
    priceUSD: 88,
    image: IMG_SPA,
    productsUsed: "Picosecond Toning Laser & Carbon Brightening Mask",
    idealFor: "Melasma, sun spots, acne marks & pore tightening",
    description:
      "Gentle picosecond toning to fade dark spots, refine texture, and reveal even-toned porcelain radiance.",
    whatsIncluded: [
      "Cleanse & pigment mapping",
      "Dual-wavelength Pico laser toning",
      "Calming centella & hyaluronic recovery mask",
      "Broad-spectrum mineral SPF application",
    ],
  },
  {
    id: "ae-3",
    slug: "microneedling-prp-rejuvenation",
    name: "Microneedling & PRP Skin Rejuvenation",
    category: "aesthetics",
    duration: "60 mins",
    pricePKR: 26000,
    priceUSD: 94,
    badge: "Glass-Skin Boost",
    image: IMG_SPA,
    productsUsed: "Sterile Dermapen, Autologous PRP & Mesotherapy",
    idealFor: "Acne scars, fine lines & glass-skin collagen renewal",
    description:
      "Collagen induction paired with platelet-rich plasma or mesotherapy serums for luminous, youthful skin.",
    whatsIncluded: [
      "Topical numbing cream for maximum comfort",
      "Precision microneedling pass",
      "Growth-factor PRP or mesotherapy infusion",
      "Post-procedure healing balm & care kit",
    ],
  },
  {
    id: "ae-4",
    slug: "diode-laser-hair-removal",
    name: "Pain-Free Diode Laser Hair Removal",
    category: "aesthetics",
    duration: "45 mins",
    pricePKR: 15000,
    priceUSD: 55,
    image: IMG_EDITORIAL,
    productsUsed: "Triple-Wavelength Ice-Cooled Diode Laser",
    idealFor: "Face, underarms, arms, legs & full-body smoothness",
    description:
      "Ice-cooled multi-wavelength laser sessions safe for all skin tones with lasting silky smoothness.",
    whatsIncluded: [
      "Skin-tone & hair-thickness calibration",
      "Ice-tip painless laser pass",
      "Soothing aloe-panthenol cooling gel",
      "Customized 6-session maintenance schedule",
    ],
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
