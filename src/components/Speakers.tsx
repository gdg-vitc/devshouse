"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { speakers } from "@/data/speakers";
import { Hubot_Sans } from "next/font/google";
import timelineStar from "@/../public/timeline-star.webp";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { motion, useScroll, useTransform } from "framer-motion";
import EchoText from "./ui/EchoText";

const hubot = Hubot_Sans({ subsets: ["latin"] });

export default function Speakers() {
  const containerRef = useRef<HTMLElement | null>(null);
  const isMobile = useIsMobile();
  const hasSingleSpeaker = speakers.length === 1;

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
      <section ref={containerRef} className="section-spacing lg:h-[250vh]">
        {/* Mobile/tablet static heading */}
        <div className="block lg:hidden py-20">
          <div className="flex items-center justify-center overflow-hidden gap-2">
            <Image
              src={timelineStar}
              alt="Star"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
              placeholder="blur"
              sizes="64px"
            />

            <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
              Speakers
            </h1>

            <Image
              src={timelineStar}
              alt="Star"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
              placeholder="blur"
              sizes="64px"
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
                src={timelineStar}
                alt="Left Star"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                placeholder="blur"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>

            <EchoText
              text="Speakers"
              scrollYProgress={scrollYProgress}
              className="text-6xl md:text-[192px] font-[Hubot Sans]"
            />

            <motion.div
              style={{ x: rightX }}
              className="z-20 w-24 h-auto md:w-32"
            >
              <Image
                src={timelineStar}
                alt="Right Star"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                placeholder="blur"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="flex flex-col justify-center items-center text-center">
        <div
          className={`grid w-full mt-10 ${
            hasSingleSpeaker
              ? "grid-cols-1 place-items-center"
              : "grid-cols-2 md:grid-cols-[1fr_0.6fr_1fr]"
          }`}
        >
          {speakers.map((speaker, index) => {
            const isMiddle = index % 3 === 1;
            const even = index % 2 === 0;
            return (
              <div
                key={index}
                className={`flex flex-col items-center md:items-center justify-start py-6 relative border-y border-white
                ${isMiddle ? "md:border border-white" : ""}
              `}
              >
                {!hasSingleSpeaker && even && (
                  <div className="block md:hidden absolute right-0 top-0 h-full w-[1px] bg-white"></div>
                )}
                <div
                  className={`w-24 h-24 md:w-80 md:h-80 overflow-hidden mt-4 mb-2
                ${isMiddle ? "md:rounded-full" : ""}
              `}
                >
                  <Image
                    src={speaker.image}
                    alt="speaker image"
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`text-center w-full md:w-64 px-2 ${hubot.className}`}
                >
                  <h3 className="text-sm md:text-2xl font-bold text-white">
                    {speaker.name}
                  </h3>
                  <p className="text-xs md:text-xl text-gray-400">
                    {speaker.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
