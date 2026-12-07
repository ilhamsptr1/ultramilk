import { getAssetPath } from "@/utils/paths";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-10 md:py-5 flex items-center justify-between pointer-events-none">
      <a
        href="#"
        className="pointer-events-auto inline-flex items-center bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-[#523122]/15 hover:scale-105 transition-transform"
        aria-label="Ultra Milk Beranda"
      >
        <Image
          width={80}
          height={32}
          src={getAssetPath("/images/ultra-milk-logo.jpg")}
          alt="Ultra Milk"
          className="h-7 md:h-8 w-auto object-contain"
        />
      </a>

      <div className="pointer-events-auto hidden md:flex items-center gap-2 bg-[#1c0b03]/75 backdrop-blur-md border border-[#faeade]/20 px-3 py-1.5 rounded-full shadow-lg">
        <a
          href="#varian"
          className="font-paragraph text-xs font-semibold uppercase tracking-wider text-[#faeade] px-3 py-1.5 rounded-full hover:bg-[#faeade]/15 transition-colors"
        >
          Varian Rasa
        </a>
        <a
          href="#nutrisi"
          className="font-paragraph text-xs font-semibold uppercase tracking-wider text-[#faeade] px-3 py-1.5 rounded-full hover:bg-[#faeade]/15 transition-colors"
        >
          Nutrisi
        </a>
        <a
          href="#tentang"
          className="font-paragraph text-xs font-semibold uppercase tracking-wider text-[#faeade] px-3 py-1.5 rounded-full hover:bg-[#faeade]/15 transition-colors"
        >
          Tentang UHT
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
