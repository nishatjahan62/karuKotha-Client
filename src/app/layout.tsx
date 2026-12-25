import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { Toaster } from "sonner";
import AppChrome from "@/components/layout/AppChrome";
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KaruKotha",
  description: "Discover handmade crafts and traditional artistry.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${hindSiliguri.variable} ${notoSerifBengali.variable}`}
    >
      <body>
        <AuthProvider>
          <CartProvider>
           <AppChrome>{children}</AppChrome>
           <Toaster
    position="top-right"
    richColors
    closeButton
    duration={3000}
    expand={false}
  />
      
          </CartProvider>
        </AuthProvider>

      </body>
    </html>
  );
}