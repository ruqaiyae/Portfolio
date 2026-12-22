import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

// next/font downloads Inter at build time and serves it from your own site,
// so visitors' browsers never contact Google Fonts.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// The heading font: rounder and more personal than Inter.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

// The site's permanent web address. Vercel fills in
// VERCEL_PROJECT_PRODUCTION_URL on every build (for example
// "portfolio-eta-smoky.vercel.app", or your own domain once you add one),
// so this never needs updating by hand. Locally it falls back to localhost.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  // Lets link previews (LinkedIn, Slack…) use full addresses for the
  // preview picture.
  metadataBase: new URL(siteUrl),
  title: "Ruqaiya Electricwala | Full-Stack Developer",
  description:
    "Full-stack developer in the San Francisco Bay Area building web apps with TypeScript, React, Next.js and Node.js, with and without AI.",
  // Extra details for link previews on LinkedIn, Slack and other sites.
  // The preview picture itself comes from opengraph-image.tsx.
  openGraph: {
    type: "website",
    siteName: "Ruqaiya Electricwala",
    title: "Ruqaiya Electricwala | Full-Stack Developer",
    description:
      "Full-stack developer in the San Francisco Bay Area building web apps with TypeScript, React, Next.js and Node.js, with and without AI.",
  },
};

// This layout wraps every page: navbar on top, the page in the middle,
// footer at the bottom.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ThemeScript may add class="dark" to
    // <html> before React loads, which is expected, so React shouldn't warn.
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col font-sans">
        <ThemeScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
