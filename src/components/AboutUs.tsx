"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import EchoText from "@/components/ui/EchoText";
import Image from "next/image";

export default function AboutUsAnimation() {
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["330%", "-75%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["-330%", "75%"]);

  return (
    <section id="about" ref={containerRef} className="bg-black  lg:pb-[25vh]">
      {/* Mobile/tablet static heading */}
      <div className="block lg:hidden py-0">
        <div className="flex items-center justify-center overflow-hidden gap-2">
          <Image
            src="/AboutsImages/left_bracket.svg"
            alt="Left Bracket"
            width={64}
            height={64}
            className="w-16 h-auto"
            loading="lazy"
          />

          <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
            About Us
          </h1>

          <Image
            src="/AboutsImages/right_bracket.svg"
            alt="Right Bracket"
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
          <motion.div style={{ x: leftX }} className="z-20 w-32 h-auto">
            <Image
              src="/AboutsImages/left_bracket.svg"
              alt="Left Bracket"
              width={128}
              height={128}
              className="w-32 h-auto"
              loading="lazy"
            />
          </motion.div>

          <EchoText
            text="About Us"
            scrollYProgress={scrollYProgress}
            className="text-6xl md:text-[192px] font-[Hubot Sans]"
          />

          <motion.div style={{ x: rightX }} className="z-20 w-32 h-auto">
            <Image
              src="/AboutsImages/right_bracket.svg"
              alt="Right Bracket"
              width={128}
              height={128}
              className="w-32 h-auto"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>

      {/* Content card + copy */}
      <div className="relative z-10 mt-10 lg:mt-12">
        <div
          style={{
            boxShadow: "0 7.5px 32.1px #0165f9",
          }}
          className="relative bg-gray-300 w-[80vw] h-[200px] md:h-[300px] mx-auto rounded-md overflow-hidden"
        >
          <Image
            src="/AboutsImages/about-us.webp"
            alt="About Us Background"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 80vw, 60vw"
            loading="lazy"
          />
        </div>

        <hr className="bg-white mx-auto w-[80vw] h-[2.5px] rounded-lg my-10" />

        <p className="text-3xl md:text-5xl text-white mx-6 md:mx-24 text-center leading-tight">
          GDG On Campus VIT Chennai is a student run community group powered by
          Google Developers. We are a passionate group of budding developers who
          work together to build solutions for local businesses and communities
          with Google technology and promote healthy developer culture.
        </p>
      </div>
    </section>
  );
}
