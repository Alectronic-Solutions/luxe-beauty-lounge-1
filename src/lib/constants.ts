export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Booking", href: "/booking" },
] as const;

export const SERVICES = [
  {
    id: "signature-facial",
    name: "Signature Facial",
    tagline: "The definitive skin ritual",
    description:
      "Ninety minutes that start with a close look at your skin. What goes on it depends on what we see.",
    duration: "90 min",
    priceFrom: "$185",
    featured: true,
    category: "Skin",
  },
  {
    id: "balayage-color",
    name: "Balayage & Color",
    tagline: "Lived-in luminosity",
    description:
      "Color painted on by hand, so it grows out softly and you can go longer between visits.",
    duration: "2 to 4 hrs",
    priceFrom: "$220",
    featured: false,
    category: "Hair",
  },
  {
    id: "bridal-packages",
    name: "Bridal Packages",
    tagline: "Your most important day, perfected",
    description:
      "Hair and makeup for the bride and whoever is standing up with her. Includes a trial, and we can come to you.",
    duration: "Custom",
    priceFrom: "$350",
    featured: false,
    category: "Event",
  },
  {
    id: "brow-lash",
    name: "Brow & Lash Artistry",
    tagline: "Frame everything",
    description:
      "Brows mapped, tinted and laminated. Lash lifts and tints instead of false lashes.",
    duration: "45 to 75 min",
    priceFrom: "$75",
    featured: false,
    category: "Detail",
  },
  {
    id: "body-treatments",
    name: "Body Treatments",
    tagline: "Head to toe, reconsidered",
    description:
      "Wraps, scrubs and hot stone massage, one at a time or together.",
    duration: "60 to 90 min",
    priceFrom: "$130",
    featured: false,
    category: "Body",
  },
  {
    id: "nail-artistry",
    name: "Nail Artistry",
    tagline: "The finishing touch",
    description:
      "Gel, hard gel extensions and nail art. Bring a picture, or let Jenna talk you into something.",
    duration: "60 to 120 min",
    priceFrom: "$65",
    featured: false,
    category: "Nails",
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Margot L.",
    location: "Larkmoor, CA",
    service: "Signature Facial",
    quote:
      "I've been to spas across three continents. Luxe Beauty Lounge is where I actually unwind. The Signature Facial changed my skin and my mornings.",
  },
  {
    id: 2,
    name: "Priya S.",
    location: "Summerlea, CA",
    service: "Bridal Package",
    quote:
      "They did my wedding hair and makeup and six of my bridesmaids, all in one morning, flawlessly. The attention to each of us individually was remarkable.",
  },
  {
    id: 3,
    name: "Christine M.",
    location: "Fenwick, CA",
    service: "Balayage & Color",
    quote:
      "Finally a colorist who listened. My hair looked better than the Pinterest photo I brought in. That never happens.",
  },
  {
    id: 4,
    name: "Adaeze O.",
    location: "Maple Row, CA",
    service: "Brow & Lash",
    quote:
      "The brow lamination was so precise I thought I'd walked out with microblading. Three weeks later, still perfect. I won't go anywhere else.",
  },
  {
    id: 5,
    name: "Rachel T.",
    location: "Highfield, CA",
    service: "Body Treatment",
    quote:
      "I booked the firming wrap on a whim before a vacation. My skin looked airbrushed for two weeks. I've since rescheduled every six weeks.",
  },
  {
    id: 6,
    name: "Danielle K.",
    location: "Cresswell, CA",
    service: "Nail Artistry",
    quote:
      "Hard gel extensions that actually lasted, and looked architectural, not tacky. The nail artist treated each nail like a canvas. Genuinely stunned.",
  },
] as const;

// Single source for the home preview and the full gallery page. Labels and
// categories match what is actually in each photo; width/height are the real
// source dimensions so next/image reserves the right box (no layout shift).
export const GALLERY_ITEMS = [
  { id: 1, label: "Signature Facial",      category: "Skin",        src: "/images/gallery/gallery-1.webp", width: 1200, height: 1600 },
  { id: 2, label: "Lived-in Balayage",     category: "Hair",        src: "/images/gallery/gallery-2.webp", width: 1200, height: 1600 },
  { id: 3, label: "Bridal Updo",           category: "Bridal",      src: "/images/gallery/gallery-3.webp", width: 1200, height: 1600 },
  { id: 4, label: "Plum Gel",     category: "Nails",       src: "/images/gallery/gallery-4.webp", width: 1200, height: 1200 },
  { id: 5, label: "Hot Stone Massage",      category: "Body",        src: "/images/gallery/gallery-5.webp", width: 1200, height: 1600 },
  { id: 6, label: "Brow & Lash Lift",      category: "Brow & Lash", src: "/images/gallery/gallery-6.webp", width: 1200, height: 1200 },
  { id: 7, label: "The body room",       category: "Body",        src: "/images/gallery/gallery-7.webp", width: 1600, height: 900 },
  { id: 8, label: "Serums on the shelf",    category: "Skin",        src: "/images/gallery/gallery-8.webp", width: 1200, height: 1600 },
  { id: 9, label: "Soft Almond Nails", category: "Nails",      src: "/images/gallery/gallery-9.webp", width: 1200, height: 1490 },
] as const;

export const GALLERY_CATEGORIES = ["All", "Skin", "Hair", "Bridal", "Brow & Lash", "Body", "Nails"] as const;

// Everyone except the founder, who has her own section on the About page.
export const TEAM = [
  { name: "Dominique Castillo",  role: "Senior colorist",      specialty: "Balayage and color correction",  src: "/images/team/team-4.webp" },
  { name: "Jenna Castell",       role: "Nail artist",          specialty: "Gel and soft almond extensions",  src: "/images/team/team-3.webp" },
  { name: "Rania Khalil",        role: "Brow and lash artist", specialty: "Brow shaping and lash lifts",  src: "/images/team/team-5.webp" },
  { name: "Celine Moreau",       role: "Skin and body therapist", specialty: "Peels, wraps and hot stone",  src: "/images/team/team-6.webp" },
] as const;


// The studio's street address is intentionally not published, the site
// shows the general area only. The exact address goes out with each
// appointment confirmation.
export const CONTACT_INFO = {
  phone: "(209) 555-0144",
  phoneHref: "tel:+12095550144",
  email: "hello@luxebeautylounge.example",
  area: "Larkmoor, California",
  areaShort: "Larkmoor, CA",
  region: "Marlow County",
  addressNote: "Private studio in downtown Larkmoor. The exact address is shared when your appointment is confirmed.",
  // Approximate town center, used for the area map and structured data.
  areasServed: ["Larkmoor", "Cresswell", "Fenwick", "Stonebrook", "Summerlea", "Garland Park"],
  hours: {
    weekday: "Tuesday to Friday, 9am to 7pm",
    saturday: "Saturday, 9am to 6pm",
    sunday: "Sunday, 10am to 4pm",
  },
} as const;

/** Google Maps embed centered on the town (not a street address). */
