export type Currency = "PKR" | "USD";

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  category: "makeup" | "hair" | "skin" | "nails" | "aesthetics";
  duration: string;
  pricePKR: number;
  priceUSD: number;
  priceLabel?: string;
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
  //Exact 14 Core Salon Services + Aesthetics & Nails
  {
    id: "hr-botox",
    slug: "botox-hair-treatment",
    name: "Botox Hair Treatment",
    category: "hair",
    duration: "180 min",
    pricePKR: 18000,
    priceUSD: 65,
    priceLabel: "On consultation",
    badge: "Deep Repair",
    image: IMG_HAIR,
    productsUsed: "Formaldehyde-Free Hair Botox & Amino Complex",
    idealFor: "Damaged, dry, frizzy & chemically treated hair",
    description: "Deep-repair botox treatment to restore damaged hair.",
    whatsIncluded: [
      "Detailed hair-strand & scalp health consultation",
      "Clarifying prep wash to remove buildup",
      "Deep-repair BTX protein & collagen infusion",
      "Gentle thermal sealing for mirror-like softness & shine",
    ],
  },
  {
    id: "mk-bridal",
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    category: "makeup",
    duration: "180 min",
    pricePKR: 25000,
    priceUSD: 90,
    badge: "Client Favorite",
    image: IMG_BRIDAL,
    productsUsed: "Dior, Charlotte Tilbury, NARS & Huda Beauty",
    idealFor: "Complete bridal makeup & styling for your big day",
    description: "Complete bridal makeup and styling for your big day.",
    whatsIncluded: [
      "Hydrating luxury skin prep & pore-blurring primer",
      "Long-wear HD bridal makeup tailored to your outfit",
      "Custom faux mink lashes & waterproof setting finish",
      "Bridal hair styling, dupatta & jewelry pinning",
    ],
  },
  {
    id: "hr-colour",
    slug: "hair-colour-highlights",
    name: "Hair Colour & Highlights",
    category: "hair",
    duration: "120 min",
    pricePKR: 4000,
    priceUSD: 15,
    badge: "Olaplex Included",
    image: IMG_HAIR,
    productsUsed: "L'Oréal Professionnel, Olaplex & Ammonia-Free Gloss",
    idealFor: "Root touch-ups, full-head colour, highlights & lowlights",
    description:
      "Root touch-ups, full-head colour, highlights, lowlights, and funky colours.",
    whatsIncluded: [
      "Custom shade & skin-undertone consultation",
      "Root touch-up, balayage, highlights, or vibrant colour",
      "Olaplex bond-protection & gloss toner",
      "Nourishing hair mask & silk blowdry finish",
    ],
  },
  {
    id: "hr-treatments",
    slug: "hair-treatments",
    name: "Hair Treatments",
    category: "hair",
    duration: "90 min",
    pricePKR: 8000,
    priceUSD: 29,
    image: IMG_HAIR,
    productsUsed: "Kérastase, Olaplex & Moroccanoil",
    idealFor: "Dryness, split ends, hair fall & dull texture",
    description:
      "Keratin, smoothing, and botox treatments for healthy hair.",
    whatsIncluded: [
      "Scalp & strand elasticity assessment",
      "Deep-conditioning keratin, smoothing, or protein mask",
      "Warm steam infusion for maximum absorption",
      "Smooth blowdry & protective shine serum",
    ],
  },
  {
    id: "hr-cut",
    slug: "haircut-styling",
    name: "Haircut & Styling",
    category: "hair",
    duration: "60 min",
    pricePKR: 2500,
    priceUSD: 9,
    image: IMG_HAIR,
    productsUsed: "Kérastase & Heat-Protectant Silk Serums",
    idealFor: "Fresh layers, trims, curtain bangs & bouncy blowouts",
    description: "Senior stylist cuts, trims, and blow-dry styling.",
    whatsIncluded: [
      "Face-shape & hair-volume consultation",
      "Relaxing salon wash & conditioning rinse",
      "Precision senior stylist cut or trim",
      "Signature bouncy blowdry or sleek finish",
    ],
  },
  {
    id: "hr-keratin",
    slug: "keratin-protein-treatment",
    name: "Keratin & Protein Treatment",
    category: "hair",
    duration: "180 min",
    pricePKR: 22000,
    priceUSD: 80,
    priceLabel: "On consultation",
    image: IMG_HAIR,
    productsUsed: "Brazilian Keratin, Protein & BTX Smoothing Complex",
    idealFor: "Frizz control, smoothness & long-lasting shine",
    description:
      "Keratin, protein, and BTX smoothing treatments for healthy, shiny hair.",
    whatsIncluded: [
      "Hair length & texture consultation",
      "Deep-cleansing pre-treatment wash",
      "Keratin & protein smoothing formula application",
      "Precision flat-iron sealing & aftercare guide",
    ],
  },
  {
    id: "nl-mehndi",
    slug: "mehndi-application",
    name: "Mehndi Application",
    category: "nails",
    duration: "30 min",
    pricePKR: 10000,
    priceUSD: 36,
    image: IMG_MAKEUP,
    productsUsed: "100% Organic Fresh Rajasthani Henna Cones",
    idealFor: "Bridal hands & feet, Mayoun, Eid & festive events",
    description: "Professional mehndi (henna) application.",
    whatsIncluded: [
      "Chemical-free organic dark-stain henna cones",
      "Custom bridal, Arabic, or minimal floral patterns",
      "Fast-dry lemon-sugar seal for rich stain",
      "Post-application care instructions",
    ],
  },
  {
    id: "mk-party",
    slug: "party-makeup-glam",
    name: "Party Makeup Glam",
    category: "makeup",
    duration: "30 min",
    pricePKR: 15000,
    priceUSD: 55,
    badge: "Most Requested",
    image: IMG_EDITORIAL,
    productsUsed: "Dior, Charlotte Tilbury, NARS & Huda Beauty",
    idealFor: "Dinners, dholkis, birthdays & family weddings",
    description: "Glamorous party makeup for any special occasion.",
    whatsIncluded: [
      "Hydrating primer & luminous HD foundation",
      "Sculpted contour, blush & champagne glow",
      "Custom eye look & faux mink lashes",
      "16-hour lock setting mist",
    ],
  },
  {
    id: "mk-senior-party",
    slug: "senior-artist-party-makeup",
    name: "Senior Artist Party Makeup",
    category: "makeup",
    duration: "30 min",
    pricePKR: 25000,
    priceUSD: 90,
    image: IMG_MAKEUP,
    productsUsed: "Dior Backstage, Armani Luminous Silk & Charlotte Tilbury",
    idealFor: "Bridesmaids, sisters of the bride & VIP galas",
    description: "Party makeup by one of our senior artists.",
    whatsIncluded: [
      "Personal consultation with Senior Makeup Artist",
      "High-definition sculpted glam & airbrush finish",
      "Custom smokey or shimmer eyes with lashes",
      "Signature hair styling & dupatta setting",
    ],
  },
  {
    id: "mk-sig-barat",
    slug: "signature-bridal-makeup-barat-nikkah",
    name: "Signature Bridal Makeup (Barat / Nikkah)",
    category: "makeup",
    duration: "300 min",
    pricePKR: 233000,
    priceUSD: 840,
    badge: "Signature Bridal",
    image: IMG_BRIDAL,
    productsUsed: "Dior, Armani, Charlotte Tilbury, Tom Ford & NARS",
    idealFor: "Your Barat or Nikkah day—complete luxury bridal suite",
    description:
      "Our signature bridal look for your Barat or Nikkah, including services.",
    whatsIncluded: [
      "Master Director signature Barat / Nikkah bridal makeup",
      "Luxury pre-makeup facial & hydration prep",
      "Couture bridal hair architecture & fresh florals",
      "Dupatta, veil & fine jewelry setting in private suite",
      "Touch-up lip & setting mist kit",
    ],
  },
  {
    id: "mk-sig-engagement",
    slug: "signature-engagement-makeup",
    name: "Signature Engagement Makeup",
    category: "makeup",
    duration: "300 min",
    pricePKR: 150000,
    priceUSD: 540,
    image: IMG_EDITORIAL,
    productsUsed: "Armani Luminous Silk, Dior, NARS & Hourglass",
    idealFor: "Engagement & Ring Ceremony celebrations",
    description: "Signature engagement makeup look.",
    whatsIncluded: [
      "Signature dewy rose-gold engagement makeup",
      "Custom textured waves or low chignon styling",
      "Faux mink lashes & radiant body luminizer",
      "Dupatta & jewelry placement",
    ],
  },
  {
    id: "mk-sig-mehndi",
    slug: "signature-mehndi-makeup",
    name: "Signature Mehndi Makeup",
    category: "makeup",
    duration: "30 min",
    pricePKR: 150000,
    priceUSD: 540,
    image: IMG_MAKEUP,
    productsUsed: "Charlotte Tilbury, NARS, M·A·C & Patrick Ta",
    idealFor: "Mehndi & Mayoun nights",
    description: "Signature Mehndi event makeup.",
    whatsIncluded: [
      "Sun-kissed bronzed glow & sweat-resistant base",
      "Kohl-defined eyes with warm gold shimmer",
      "Braided or floral gajray hair styling",
      "Tikka, passaa & dupatta pinning",
    ],
  },
  {
    id: "mk-sig-walima",
    slug: "signature-walima-makeup",
    name: "Signature Walima Makeup",
    category: "makeup",
    duration: "300 min",
    pricePKR: 200000,
    priceUSD: 720,
    badge: "Client Favorite",
    image: IMG_BRIDAL,
    productsUsed: "Dior, Armani, Charlotte Tilbury & Tom Ford",
    idealFor: "Walima & evening reception glamour",
    description: "Signature Walima bridal makeup and styling.",
    whatsIncluded: [
      "Signature editorial glass-skin Walima makeup",
      "Sculpted Hollywood waves or sleek bridal updo",
      "Gown, veil & jewelry setting",
      "Private VIP suite hospitality",
    ],
  },
  {
    id: "sk-spa-facials",
    slug: "spa-facials",
    name: "Spa & Facials",
    category: "skin",
    duration: "60 min",
    pricePKR: 5000,
    priceUSD: 18,
    badge: "Signature Ritual",
    image: IMG_SPA,
    productsUsed: "Guinot Paris, 24K Gold Leaf & Hyaluronic Serums",
    idealFor: "Skin brightening, hydration & deep relaxation",
    description: "Relaxing spa treatments and skin-renewing facials.",
    whatsIncluded: [
      "Skin-type analysis & botanical double cleanse",
      "Gentle exfoliation, steam & pore refinement",
      "Relaxing lymphatic facial & shoulder massage",
      "Glow-boosting mask & SPF barrier finish",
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
