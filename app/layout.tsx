import type { Metadata } from "next";
import { Inter, Inter_Tight, Playfair_Display } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Preloader from "@/components/ui/Preloader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { BRAND } from "@/data/brand";

const body = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap"
});

const display = Inter_Tight({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600"]
});

const serif = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500"],
  style: ["normal", "italic"]
});

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.taglineShort}`,
  description: `${BRAND.name} — ${BRAND.mission} ${BRAND.duality}`,
  metadataBase: new URL("https://daa-journee.example"),
  openGraph: {
    title: `${BRAND.name} — ${BRAND.taglineShort}`,
    description: BRAND.duality,
    type: "website",
    locale: "ru_RU"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${body.variable} ${display.variable} ${serif.variable}`}
    >
      <body className="min-h-svh antialiased">
        <Preloader />
        <SmoothScroll>
          <Cursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </SmoothScroll>
      </body>
    </html>
  );
}
