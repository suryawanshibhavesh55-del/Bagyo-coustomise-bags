import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

import { SITE_CONFIG } from "@/utils/config";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bagyo Customise Bags | Premium Handcrafted & Personalised Bags",
  description: "Shop premium handcrafted, embroidered and customized bags at Bagyo Customise Bags. Explore unique floral, personalized and trending handbag designs. Order easily via WhatsApp.",
  keywords: "Bagyo Customise Bags, Bagyo Bags, Customised Bags, Personalised Tote Bags, Handmade bags Patna, Premium ladies bags, Handcrafted bags India, Personalized bags India, Embroidered ladies bags, Floral handbags India",
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    title: "Bagyo Customise Bags | Premium Handcrafted & Personalised Bags",
    description: "Shop premium handcrafted, embroidered and customized bags at Bagyo Customise Bags. Explore unique floral, personalized and trending handbag designs. Order easily via WhatsApp.",
    url: SITE_CONFIG.siteUrl,
    siteName: "Bagyo Customise Bags",
    images: [
      {
        url: "/assets/product_1.jpeg",
        width: 1200,
        height: 630,
        alt: "Bagyo Customise Bags Premium Handcrafted Tote Bag",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bagyo Customise Bags | Premium Handcrafted & Personalised Bags",
    description: "Shop premium handcrafted, embroidered and customized bags at Bagyo Customise Bags. Explore unique floral, personalized and trending handbag designs. Order easily via WhatsApp.",
    images: ["/assets/product_1.jpeg"],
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
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#FCF7F5]">
        {/* Sticky scrollable header */}
        <Header />
        
        {/* Primary Page Content */}
        <main className="flex-grow pb-16 md:pb-0">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Mobile bottom navigation sticky bar */}
        <BottomNav />
      </body>
    </html>
  );
}
