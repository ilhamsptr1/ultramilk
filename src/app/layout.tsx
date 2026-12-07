import type { Metadata } from "next";
import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Ultra Milk | 100% Susu Sapi Segar UHT",
  description:
    "Kampanye interaktif Ultra Milk UHT: kesegaran 100% susu sapi segar dalam varian Cokelat, Stroberi, dan Moka, kaya kalsium dan vitamin alami.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
