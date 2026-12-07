import { getAssetPath } from "@/utils/paths";
import { useGSAP } from "@gsap/react";
import { flavorList } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import Image from "next/image";

const FlavorSlider = () => {
  const sliderRef = useRef<null | HTMLDivElement>(null);

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const section = document.querySelector('.flavor-section');
    const scrollAmount = (section?.scrollWidth || 0) - window.innerWidth;

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount}px`,
          scrub: true,
          pin: true,
          snap: 1 / (flavorList.length - 1),
        },
      });

      tl.to(".flavor-section", {
        x: `-${scrollAmount}px`,
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<"
      );
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorList.map((flavor) => (
          <div key={flavor.name} className={`relative z-30 lg:w-[50vw] w-[88vw] max-w-[384px] lg:max-w-none lg:h-[70vh] md:w-[85vw] md:h-[50vh] h-80 flex-none ${flavor.rotation} flex justify-center items-center`}>
            {flavor.isCustom ? (
              <div className="relative size-full rounded-[20px] md:rounded-[2vw] overflow-hidden shadow-2xl">
                <Image src={getAssetPath(`/images/${flavor.imgSrc}`)} alt={flavor.name} width={1000} height={1000} quality={100} unoptimized className="size-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 md:p-7">
                  <span className="font-sans text-milk text-2xl md:text-4xl font-bold uppercase tracking-tight drop-shadow">
                    {flavor.name}
                  </span>
                </div>
              </div>
            ) : (
              <>
                <Image src={getAssetPath(`/images/${flavor.color}-bg.svg`)} alt="flavor" width={1000} height={1000} className="absolute bottom-0" />
                <Image src={getAssetPath(`/images/${flavor.color}-drink.webp`)} alt="flavor" width={455} height={455} className="drinks w-64 md:w-[455px]" />
                <Image src={getAssetPath(`/images/${flavor.color}-elements.webp`)} alt="flavor" width={500} height={500} className="elements" />
                <h1>{flavor.name}</h1>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
