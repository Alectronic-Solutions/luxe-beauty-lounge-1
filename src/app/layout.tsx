import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import { FloatingBookButton } from "@/components/layout/FloatingBookButton";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { assetPath } from "@/lib/assetPath";
import { BASE_PATH, SITE_URL, canonical } from "@/lib/site";
import { DemoChat } from "@/components/DemoChat";
import DemoNotice from "./DemoNotice";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/layout/SampleBar';
import ThankYou from '@/components/ThankYou';

const bodoni = localFont({
  src: [
    { path: "./fonts/bodoni-moda-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/bodoni-moda-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/bodoni-moda-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/bodoni-moda.woff2", weight: "400", style: "normal" },
    { path: "./fonts/bodoni-moda.woff2", weight: "500", style: "normal" },
    { path: "./fonts/bodoni-moda.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dm-sans.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const OG_IMAGE = canonical("/images/og.jpg");

// Tints the mobile browser chrome to match the plum header.
export const viewport: Viewport = {
  themeColor: "#1C0B2E",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Luxe Beauty Lounge | Luxury Day Spa & Salon",
    template: "%s | Luxe Beauty Lounge",
  },
  description:
    "A private day spa and salon in Larkmoor, California. Facials, hair color, brows, nails, body treatments and bridal, one client per room.",
  keywords: [
    "luxury salon",
    "day spa",
    "balayage",
    "bridal beauty",
    "signature facial",
    "beauty lounge",
    "Larkmoor CA salon",
  ],
  alternates: {
    canonical: canonical("/"),
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Luxe Beauty Lounge",
    url: canonical("/"),
    title: "Luxe Beauty Lounge | Luxury Day Spa & Salon",
    description:
      "A private day spa and salon in Larkmoor, California. One client per room.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Luxe Beauty Lounge, Luxury Day Spa & Salon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxe Beauty Lounge | Luxury Day Spa & Salon",
    description:
      "A private day spa and salon in Larkmoor, California. One client per room.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
        <link rel="icon" href={assetPath("/favicon.ico")} sizes="16x16 32x32 48x48" type="image/x-icon" />
        <link rel="shortcut icon" href={assetPath("/favicon.ico")} />
        <link rel="apple-touch-icon" href={assetPath("/favicon.png")} />
      </head>
      <body className="font-body antialiased bg-ivory text-charcoal">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SampleBar />
        <MotionProvider>
          {children}
          <DemoNotice />
          <FloatingBookButton />
          <ThankYou />
        <DemoChat
            site="luxe-beauty"
            name="Luxe Beauty Lounge"
            note="AI assistant for a fictional salon. It can make mistakes, and it cannot hold an appointment."
            greeting="Hello. Tell me what you have in mind and how long you have, and I'll suggest something from the menu."
            starters={["I have 90 minutes on Saturday", "What does balayage cost?", "Do you do bridal parties?"]}
            base={BASE_PATH}
            pages={{
              "/services": "the Services page",
              "/booking": "the Booking page",
              "/gallery": "the Gallery",
              "/about": "the About page",
            }}
            theme={{
              "--chat-main": "#1C0B2E",
              "--chat-on-main": "#FFFFFF",
              "--chat-paper": "#FFFFFF",
              "--chat-card": "#EFE4EC",
              "--chat-ink": "#1C0B2E",
              "--chat-line": "rgb(28 11 46 / 0.25)",
              "--chat-radius": "18px",
              "--chat-font": "var(--font-dm-sans), system-ui, sans-serif",
              "--chat-head-font": "var(--font-cormorant), Georgia, serif",
            }}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
