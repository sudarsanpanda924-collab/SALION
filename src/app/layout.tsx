import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Aura Salon | Luxury Beauty Experience",
    template: "%s | Aura Salon",
  },
  description:
    "Aura Salon is a premium luxury salon website experience with cinematic booking, expert stylists, transformations, reviews, and memberships.",
  keywords: [
    "Aura Salon",
    "luxury salon",
    "beauty salon",
    "hair styling",
    "bridal makeup",
    "spa",
    "premium salon website",
  ],
  openGraph: {
    title: "Aura Salon | Luxury Beauty Experience",
    description:
      "Where beauty meets perfection. Premium salon services, expert stylists, transformations, and online booking.",
    url: "/",
    siteName: "Aura Salon",
    images: [
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Luxury salon interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Salon | Luxury Beauty Experience",
    description: "Where beauty meets perfection.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
