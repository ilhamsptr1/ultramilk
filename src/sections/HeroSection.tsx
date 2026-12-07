import { getAssetPath } from "@/utils/paths";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onLoaded: () => void;
  triggerAnimation: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onLoaded, triggerAnimation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoaded();
    }, 900);

    return () => clearTimeout(timer);
  }, [onLoaded]);

  useGSAP(
    () => {
      if (!triggerAnimation) return;

      const tl = gsap.timeline();
      tl.fromTo(
        ".hero-content-animate",
        { opacity: 0.25, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        }
      );

      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-container",
          start: "1% top",
          end: "bottom top",
          scrub: true,
        },
      });
      heroTl.to(".hero-container", {
        rotate: 4,
        scale: 0.94,
        yPercent: 18,
        ease: "power1.inOut",
      });
    },
    { dependencies: [triggerAnimation] }
  );

  return (
    <section className="bg-main-bg">
      <div className="hero-container !bg-[#2c1003]">
        {/* Ambient Blurred Background for Desktop */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <Image
            src={getAssetPath("/images/hero-bg-custom.jpg")}
            alt=""
            fill
            quality={10}
            unoptimized
            priority
            className="object-cover blur-[72px] opacity-65 scale-110"
          />
        </div>

        {/* Main Sharp Product Visual (properly anchored inset-0 on mobile & desktop) */}
        <div className="absolute inset-0 z-[1]">
          <Image
            src={getAssetPath("/images/hero-bg-custom.jpg")}
            alt="Kemasan Ultra Milk Rasa Cokelat dengan percikan susu segar"
            fill
            quality={100}
            unoptimized
            priority
            className="object-cover object-center md:object-contain"
            onLoad={() => {
              onLoaded();
            }}
          />
        </div>

        {/* Editorial dark vignette so copy stays sharp while product shines through center */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(24,9,2,0.78) 0%, rgba(24,9,2,0.18) 38%, rgba(24,9,2,0.22) 60%, rgba(24,9,2,0.92) 100%)",
          }}
        />

        <div className="hero-content">
          {/* Top Headline Block */}
          <div className="flex flex-col items-center gap-3 md:gap-4 hero-content-animate">
            <span className="font-paragraph text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#f3d1a0] bg-[#1c0b03]/70 backdrop-blur-md border border-[#faeade]/25 px-3.5 py-1 rounded-full">
              Susu Cair UHT Pilihan Keluarga
            </span>
            <h1 className="hero-title">100% Susu Sapi Segar</h1>
            <div className="hero-text-scroll">
              <div className="hero-subtitle">
                <h1>Nikmat &amp; Bernutrisi</h1>
              </div>
            </div>
          </div>

          {/* Bottom Subtitle, CTAs & Scroll Cue */}
          <div className="flex flex-col items-center gap-4 hero-content-animate">
            <h2 className="bg-[#1c0b03]/70 backdrop-blur-md py-2.5 px-5 rounded-2xl border border-[#faeade]/20 shadow-xl">
              Diproses higienis dengan teknologi UHT tanpa bahan pengawet untuk menjaga rasa lezat dan nutrisi alami di setiap kemasan.
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#varian"
                className="hero-button inline-flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                Jelajahi Varian
              </a>
              <a
                href="https://www.ultrajaya.co.id/products/ultra-milk-full-Cream/ind"
                target="_blank"
                rel="noopener noreferrer"
                className="font-paragraph text-xs md:text-sm font-bold uppercase tracking-wide text-[#faeade] bg-[#1c0b03]/75 backdrop-blur-md border border-[#faeade]/35 rounded-full py-3 md:py-3.5 px-6 hover:bg-[#faeade]/15 transition-colors"
              >
                Info Produk Resmi
              </a>
            </div>

            <div className="flex items-center gap-2 text-[#faeade]/80 font-paragraph text-xs font-semibold tracking-wider uppercase">
              <span>Scroll untuk eksplorasi</span>
              <span aria-hidden="true">↓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
