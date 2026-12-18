"use client";

import React, { useRef } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import RedStarSVG from "../../public/red-star.svg";
import EchoText from "./ui/EchoText";
import { motion, useScroll, useTransform } from "framer-motion";

// Import images dynamically
const imageCount = 13;
const images: string[] = Array.from(
  { length: imageCount },
  (_, i) => `/comm/${i + 1}.png`,
);

export default function Community(): React.JSX.Element {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["330%", "-75%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["-330%", "75%"]);

  return (
    <>
      <section ref={containerRef} className="relative">
        {/* Mobile/tablet static heading */}
        <div className="py-8 bg-black lg:hidden">
            <div className="flex items-center justify-center overflow-hidden gap-4">
              <Image
                src={RedStarSVG}
                alt="Star"
                width={64}
                height={64}
                className="w-16 h-auto"
                loading="lazy"
              />

            <h1 className="text-5xl font-bold font-[Hubot Sans] text-white text-center">
              COMMUNITY <br /> PARTNERS
            </h1>

              <Image
                src={RedStarSVG}
                alt="Star"
                width={64}
                height={64}
                className="w-16 h-auto"
                loading="lazy"
              />
            </div>
        </div>

        {/* Desktop scroll animation */}
        <div className="hidden lg:block relative min-h-[300vh]">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
              <div className="flex items-center">
                <motion.div style={{ x: leftX }} className="z-20 w-32 h-auto">
                  <Image
                    src={RedStarSVG}
                    alt="Star"
                    width={128}
                    height={128}
                    className="w-32 h-auto"
                    loading="lazy"
                  />
                </motion.div>

                <div className="flex flex-col items-center">
                  <EchoText
                    text="COMMUNITY PARTNERS"
                    scrollYProgress={scrollYProgress}
                    className="text-5xl md:text-[96px] font-[Hubot Sans]"
                  />
                </div>
                <motion.div style={{ x: rightX }} className="z-20 w-32 h-auto">
                  <Image
                    src={RedStarSVG}
                    alt="Star"
                    width={128}
                    height={128}
                    className="w-32 h-auto"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
        </div>
      </section>

      <div
        id="community"
        className="flex flex-col justify-center items-center bg-black w-full gap-4 md:gap-6 mt-16 md:mt-24 mb-24 md:mb-32"
      >
        <Marquee speed={80}>
          {images
            .slice(0, Math.ceil(images.length / 2))
            .map((src: string, index: number) => (
              <Image
                key={index}
                src={src}
                alt={`Community Partner ${index + 1}`}
                height={260}
                width={390}
                className="mx-12
              w-[160px] md:w-[270px] mb-4"
              />
            ))}
        </Marquee>
        <Marquee direction="right" className="mt-8 md:mt-12" speed={80}>
          {images
            .slice(Math.ceil(images.length / 2))
            .map((src: string, index: number) => (
              <Image
                key={index + images.length / 2}
                src={src}
                alt={`Community Partner ${index + 1}`}
                height={260}
                width={390}
                className="mx-12
              w-[160px] md:w-[270px] mb-4"
              />
            ))}
        </Marquee>
      </div>
    </>
  );
}
