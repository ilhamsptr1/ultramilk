"use client";
import { getAssetPath } from "@/utils/paths";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

interface PreloaderProps {
  isLoaded: boolean;
  onFinish: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ isLoaded, onFinish }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const [progress, setProgress] = useState(35);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      setProgress(100);
      return;
    }
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + 12 : prev));
    }, 120);
    return () => clearInterval(interval);
  }, [isLoaded]);

  useEffect(() => {
    if (!isLoaded || finishedRef.current) return;
    finishedRef.current = true;
    const node = containerRef.current;
    if (!node) {
      setHidden(true);
      onFinish();
      return;
    }
    gsap.to(node, {
      yPercent: -100,
      duration: 0.45,
      delay: 0.12,
      ease: "power3.inOut",
      onComplete: () => {
        setHidden(true);
        onFinish();
      },
    });
  }, [isLoaded, onFinish]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2c1003] overflow-hidden"
    >
      <div className="mb-6 bg-[#faeade] p-3 rounded-2xl shadow-2xl">
        <Image
          src={getAssetPath("/images/ultra-milk-logo.jpg")}
          alt="Ultra Milk Logo"
          width={96}
          height={96}
          className="w-20 h-20 md:w-24 md:h-24 object-contain"
          priority
        />
      </div>
      <div className="w-56 h-1.5 bg-[#faeade]/20 rounded-full overflow-hidden relative">
        <div
          className="absolute top-0 left-0 h-full bg-[#e3a458] transition-all duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 font-paragraph font-semibold text-[#faeade]/90 uppercase tracking-widest text-xs">
        Menyiapkan Kesegaran... {Math.round(progress)}%
      </div>
    </div>
  );
};

export default Preloader;
