"use client";

import { useRef } from "react";
import MainPrize from "./MainPrizeCard";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import EchoText from "../ui/EchoText";
import { useIsMobile } from "@/hooks/use-is-mobile";

export default function Prizes() {
  const PrizeInfo = [
    {
      src: "/images/prizes/gold.webp",
      width: 300,
      height: 300,
      price: "≈ $250",
      alt: "1st",
    },
    {
      src: "/images/prizes/bronze.webp",
      width: 250,
      height: 250,
      price: "≈ $100",
      alt: "3rd",
    },
    {
      src: "/images/prizes/silver.webp",
      width: 250,
      height: 250,
      price: "≈ $150",
      alt: "2nd",
    },
  ];

  const containerRef = useRef(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const leftX = useTransform(
    scrollYProgress,
    isMobile ? [0, 1] : [0, 0.3],
    isMobile ? ["120%", "-10%"] : ["260%", "-60%"],
  );
  const rightX = useTransform(
    scrollYProgress,
    isMobile ? [0, 1] : [0, 0.3],
    isMobile ? ["-120%", "10%"] : ["-260%", "60%"],
  );

  return (
    <>
      <section
        ref={containerRef}
        className="bg-black section-spacing lg:h-[250vh] lg:-my-64 lg:my-0"
      >
        {/* Mobile/tablet static heading */}
        <div className="block lg:hidden py-8">
          <div className="flex items-center justify-center overflow-hidden gap-2">
            <Image
              src="/images/prizes/star.webp"
              alt="Star"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
            />

            <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
              Prizes
            </h1>

            <Image
              src="/images/prizes/star.webp"
              alt="Star"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
            />
          </div>
        </div>

        {/* Desktop scroll animation */}
        <div className="hidden lg:block relative h-[250vh]">
          <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
            <motion.div
              style={{ x: leftX }}
              className="z-20 w-24 h-auto md:w-32"
            >
              <Image
                src="/images/prizes/star.webp"
                alt="Left Star"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>

            <EchoText
              text="Prizes"
              scrollYProgress={scrollYProgress}
              className="text-6xl md:text-[192px] font-[Hubot Sans]"
            />

            <motion.div
              style={{ x: rightX }}
              className="z-20 w-24 h-auto md:w-32"
            >
              <Image
                src="/images/prizes/star.webp"
                alt="Right Star"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>
          </div>
        </div>
      </section>
      <section
        id="prizes"
        className="w-full flex flex-col justify-center items-center overflow-hidden mb-8 font-hubot-sans bg-black"
      >
        <div className="flex flex-row justify-center items-end md:px-12 md:gap-x-10 lg:gap-x-32 mt-4 lg:mt-[60px] mb-[60px]">
          <div className="w-[30%]">
            <div className="absolute">
              <div className="absolute top-1/3 left-1/3 w-32 h-48 md:w-64 md:h-80 rounded-full bg-slate-500 blur-3xl z-[-1] opacity-150 md:mt-[60px] md:ml-[-30px] mt-[40px] ml-[-10px]"></div>
            </div>
            <MainPrize
              src={PrizeInfo[1].src}
              width={PrizeInfo[1].width}
              height={PrizeInfo[1].height}
              price={PrizeInfo[1].price}
              alt={PrizeInfo[1].alt}
            />
          </div>
          <div className="w-[40%]">
            <div className="absolute z-[-1] left-1/2 transform -translate-x-1/2">
              <div className="relative w-[220px] h-[300px] ml-[10px] md:w-[600px] md:h-[600px] md:mt-12">
                {/* background placeholder */}
              </div>
            </div>
            <div className="absolute">
              <div className="absolute top-1/3 left-1/3 w-32 h-44 md:w-96 md:h-[400px] mt-[30px] ml-[30px] rounded-full bg-[#FDDB85] blur-3xl z-[-1] opacity-70 flex items-center justify-center md:mt-[50px] md:ml-[-20px]">
                <div className="w-32 h-44 md:w-56 md:h-56 rounded-full bg-[#FFC727] blur-3xl z-[-1] opacity-100 "></div>
              </div>
            </div>

            <MainPrize
              src={PrizeInfo[0].src}
              width={PrizeInfo[0].width}
              height={PrizeInfo[0].height}
              price={PrizeInfo[0].price}
              alt={PrizeInfo[0].alt}
            />
          </div>
          <div className="w-[30%]">
            <div className="absolute">
              <div className="absolute top-1/3 left-1/3 w-32 h-48 ml-[-10px] mt-[40px] md:w-64 md:h-80 rounded-full bg-[#0387DA] blur-3xl z-[-1] opacity-75 md:mt-[60px]"></div>
            </div>
            <MainPrize
              src={PrizeInfo[2].src}
              width={PrizeInfo[2].width}
              height={PrizeInfo[2].height}
              price={PrizeInfo[2].price}
              alt={PrizeInfo[2].alt}
            />
          </div>
        </div>
      </section>
    </>
  );
}
