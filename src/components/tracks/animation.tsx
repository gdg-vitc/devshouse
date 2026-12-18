"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import EchoText from "@/components/ui/EchoText"; // Import the component from File 1

export default function TracksAnimation() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["330%", "-75%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["-330%", "75%"]);

  return (
    <section ref={containerRef} className="bg-black section-spacing lg:h-[300vh]">
      {/* Mobile/tablet static heading */}
      <div className="block lg:hidden py-8">
        <div className="flex items-center justify-center overflow-hidden gap-2">
          <Image
            src="/tracks/star.svg"
            alt="Star"
            width={64}
            height={64}
            className="w-16 h-auto"
            loading="lazy"
          />

          <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
            Tracks
          </h1>

          <Image
            src="/tracks/star.svg"
            alt="Star"
            width={64}
            height={64}
            className="w-16 h-auto"
            loading="lazy"
          />
        </div>
      </div>

      {/* Desktop scroll animation */}
      <div className="hidden lg:block relative h-[300vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <motion.div
            style={{ x: leftX }}
            className="z-20 w-24 h-auto md:w-32"
          >
            <Image
              src="/tracks/star.svg"
              alt="Star"
              width={128}
              height={128}
              className="w-24 h-auto md:w-32"
              loading="lazy"
              sizes="(max-width: 768px) 96px, 128px"
            />
          </motion.div>

          <EchoText
            text="Tracks"
            scrollYProgress={scrollYProgress}
            className="text-6xl md:text-[192px] font-[Hubot Sans]"
          />

          <motion.div
            style={{ x: rightX }}
            className="z-20 w-24 h-auto md:w-32"
          >
            <Image
              src="/tracks/star.svg"
              alt="Star"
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
  );
}
