import type { Metadata } from "next";
import {
  fontGeistSans,
  fontGeistMono,
  fontInter,
  fontJetBrainsMono,
} from "./fonts";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ScrollIndicator } from "@/components/layout/ScrollIndicator";
import { CalendlyProvider } from "@/components/layout/CalendlyProvider";
import { siteJsonLd } from "@/data/seo";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.telosdigital.agency"),
  title: {
    default: "Telos Digital | Software Architecture & Product Engineering Studio",
    template: "%s | Telos Digital",
  },
  description:
    "Production software engineering studio. Full-stack cloud web systems, high-speed retail commerce, native mobile apps, and refined digital products.",
  keywords: [
    "Telos Digital",
    "software engineering studio",
    "Next.js agency",
    "web development Bangladesh",
    "full-stack engineering",
    "React developers",
    "cloud architecture",
    "Telos Cart",
    "mobile app development",
    "enterprise software development",
  ],
  authors: [{ name: "Telos Digital", url: "https://www.telosdigital.agency" }],
  creator: "Telos Digital",
  publisher: "Telos Digital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.telosdigital.agency",
    siteName: "Telos Digital",
    title: "Telos Digital | Software Architecture & Product Engineering",
    description:
      "Production software engineering studio. Full-stack cloud web systems, high-speed retail commerce, native mobile apps, and refined digital products.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Telos Digital — Software Architecture & Product Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Telos Digital | Software Architecture & Product Engineering",
    description:
      "Production software engineering studio. Full-stack cloud web systems, high-speed retail commerce, native mobile apps, and refined digital products.",
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/icon-48x48.png"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "w3gqKXD2VVD3c9ZrClUNjQLtsJKfzTnufkTqCyf7pyo",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontGeistSans.variable} ${fontGeistMono.variable} ${fontInter.variable} ${fontJetBrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://calendly.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://calendly.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#141312] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <CalendlyProvider>
          {children}
          <FloatingWhatsApp />
          <MobileBottomNav />
          <ScrollIndicator />
        </CalendlyProvider>
        <Analytics />
      </body>
    </html>
  );
}
