"use client";

import timelineImage from "@/../public/timeline-26.webp";
import timelineStar from "@/../public/timeline-star.webp";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { TimelineText } from "./TimelineText";
import EchoText from "./ui/EchoText";

const CheckPointDates = [
  "1 Feb '26",
  "7 Mar '26",
  "15 Mar '26",
  "17 Mar '26",
  "27 Mar '26",
  "29 Mar '26",
];

const Timeline = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const leftX = useTransform(
    scrollYProgress,
    isMobile ? [0, 1] : [0, 0.3],
    isMobile ? ["120%", "-10%"] : ["260%", "-60%"]
  );
  const rightX = useTransform(
    scrollYProgress,
    isMobile ? [0, 1] : [0, 0.3],
    isMobile ? ["-120%", "10%"] : ["-260%", "60%"]
  );

  return (
    <>
      <section ref={containerRef} className=" section-spacing lg:h-[250vh] ">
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
              Timeline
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
              text="Timeline"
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
      <div className="mt-0 sm:-mt-32 lg:-mt-56 relative">
        <Image
          src={timelineImage}
          alt="Timeline SVG"
          width={1920}
          height={2333}
          className="top-0 left-0"
          loading="lazy"
          placeholder="blur"
        />
        <TimelineText
          className="absolute left-0 top-0 aspect-[1920/2333] max-w-full"
          TimelineDates={CheckPointDates}
        />
      </div>
    </>
  );
};

export default Timeline;
