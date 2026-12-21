import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// next/font downloads Inter at build time and serves it from your own site,
// so visitors' browsers never contact Google Fonts.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ruqaiya Electricwala | Full-Stack Developer",
  description:
    "Full-stack developer in the San Francisco Bay Area building web apps with TypeScript, React, Next.js and Node.js, with and without AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
