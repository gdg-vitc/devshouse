"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useScroll, motion, AnimatePresence } from "framer-motion";
import EchoText from "./ui/EchoText";

import img1 from "@/../public/glimpses/1.webp";
import img2 from "@/../public/glimpses/2.webp";
import img3 from "@/../public/glimpses/3.webp";
import img4 from "@/../public/glimpses/4.webp";
import img5 from "@/../public/glimpses/5.webp";
import img6 from "@/../public/glimpses/6.webp";
import img7 from "@/../public/glimpses/7.webp";
import img8 from "@/../public/glimpses/8.webp";
import img9 from "@/../public/glimpses/9.webp";
import img10 from "@/../public/glimpses/10.webp";
import img11 from "@/../public/glimpses/11.webp";
import img12 from "@/../public/glimpses/12.webp";
import img13 from "@/../public/glimpses/13.webp";
import img14 from "@/../public/glimpses/14.webp";
import img15 from "@/../public/glimpses/15.webp";
import img16 from "@/../public/glimpses/16.webp";
import img17 from "@/../public/glimpses/17.webp";
import img18 from "@/../public/glimpses/18.webp";
import img19 from "@/../public/glimpses/19.webp";
import img20 from "@/../public/glimpses/20.webp";

const Glimpses: React.FC = () => {
  const containerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const imageArray = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
    img13,
    img14,
    img15,
    img16,
    img17,
    img18,
    img19,
    img20,
  ];

  // Get the current 8 images to display
  const displayedImages = [
    imageArray[currentIndex % imageArray.length],
    imageArray[(currentIndex + 1) % imageArray.length],
    imageArray[(currentIndex + 2) % imageArray.length],
    imageArray[(currentIndex + 3) % imageArray.length],
    imageArray[(currentIndex + 4) % imageArray.length],
    imageArray[(currentIndex + 5) % imageArray.length],
    imageArray[(currentIndex + 6) % imageArray.length],
    imageArray[(currentIndex + 7) % imageArray.length],
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end end"],
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 3) % imageArray.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [imageArray.length]);

  return (
    <section ref={containerRef} className="relative section-spacing" id="glimpses">
      <div className="md:min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl md:p-6">
          <div className="grid grid-cols-3 md:gap-8 gap-3 place-items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${currentIndex % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[0]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img2-${(currentIndex + 1) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[1]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img3-${(currentIndex + 2) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[2]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img4-${(currentIndex + 3) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[3]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <div className="relative w-full" style={{ willChange: "auto" }}>
              <div className="w-full aspect-square" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <EchoText
                  text="Glimpses"
                  scrollYProgress={scrollYProgress}
                  className="text-2xl md:text-7xl font-[Hubot Sans]"
                />
                <Image
                  src="/star.svg"
                  alt="star"
                  width={84}
                  height={84}
                  className="pointer-events-none absolute -top-4 md:-top-6 -right-4 md:-right-6 rotate-12 md:scale-50"
                  loading="lazy"
                  sizes="84px"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img5-${(currentIndex + 4) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[4]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img6-${(currentIndex + 5) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[5]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img7-${(currentIndex + 6) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[6]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`img8-${(currentIndex + 7) % 8}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={displayedImages[7]}
                  alt="glimpse"
                  className="w-full aspect-square rounded-sm object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 33vw, 30vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Glimpses;
