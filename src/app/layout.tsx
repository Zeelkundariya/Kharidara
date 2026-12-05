import type { Metadata } from "next";
import CartProvider from "@/components/cart/CartProvider";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kharidara — Curated Everyday Storefront",
  description:
    "Shop curated electronics, fashion, accessories, home, and lifestyle essentials at Kharidara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF7F5] font-sans text-[#24181B]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
