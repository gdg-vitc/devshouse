"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, MotionValue, useInView, useSpring } from "framer-motion";
import Image from "next/image";
import useWindowSize from "@/hooks/use-window-size";

const RED_CAP_IMAGE = "/redcap.png";
const BLUE_CAP_IMAGE = "/bluecap.png";

function calculateCapXPositions(vw: number, vh: number, direction: "left" | "right") {
  const isTablet = (vw >= 768 && vw <= 1024) && (vh >= 1024 && vh <= 1366);
  const isMobile = vw < 768;

  // Increased baseUnit for more dramatic movement
  const baseUnit = vw < 500 ? 0.08 : vw < 768 ? 0.08 : isTablet ? 0.08 : vw < 1024 ? 0.10 : 0.08;

  const multiplier = direction === "left" ? -1 : 1;

  const start = baseUnit * vw * multiplier * (isMobile ? 1 : 0.8);
  const mid1 = baseUnit * vw * multiplier * (isMobile ? 2 : 1.5);
  const mid2 = baseUnit * vw * multiplier * (isMobile ? 3 : 2.5);
  const end = baseUnit * vw * multiplier * (isMobile ? 5.5 : 3.5);

  return [start, mid1, mid2, end];
}

function calculateCapYPositions(vw: number, vh: number, direction: "up" | "down") {
  const isLaptop = vw > 1024;
  const baseUnit = vh < 700 ? 0.03 : vh < 900 ? 0.04 : 0.05;

  if (direction === "up") {
    return [baseUnit * 0.6 * vh, -baseUnit * vh * 1];
  } else {
    const endMultiplier = isLaptop ? 3 : 1;
    return [-baseUnit * vh * 0.6, baseUnit * vh * endMultiplier];
  }
}

function calculateCapSize(vw: number, vh: number): number {
  const isTablet = (vw >= 768 && vw <= 1024) && (vh >= 1024 && vh <= 1366);

  if (vw < 400) return 60;
  if (vw < 500) return 70;
  if (vw < 768) return 90;
  if (isTablet) return 130;
  if (vw < 1280) return 150;
  return 180;
}

interface OutlineLayerProps {
  y: MotionValue<string>;
  opacity: MotionValue<number>;
  text: string;
  className?: string;
}

const OutlineLayer = ({ y, opacity, text, className }: OutlineLayerProps) => (
  <motion.h2
    style={{
      y,
      opacity,
      WebkitTextStroke: "1px rgba(255, 255, 255, 1)",
      color: "transparent",
    }}
    className={`absolute whitespace-nowrap font-bold ${className}`}
  >
    {text}
  </motion.h2>
);

export function SponsorAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height } = useWindowSize();

  const isInView = useInView(containerRef, {
    once: true,
    margin: "-20% 0px -20% 0px"
  });

  const vw = width || 1024;
  const vh = height || 768;
  const isMobile = vw < 768;

  const animationConfig = useMemo(() => {
    const redCapXPositions = calculateCapXPositions(vw, vh, "left");
    const blueCapXPositions = calculateCapXPositions(vw, vh, "right");
    const redCapYPositions = calculateCapYPositions(vw, vh, "up");
    const blueCapYPositions = calculateCapYPositions(vw, vh, "down");
    const capSize = calculateCapSize(vw, vh);

    return {
      redCapX: redCapXPositions,
      blueCapX: blueCapXPositions,
      redCapY: redCapYPositions,
      blueCapY: blueCapYPositions,
      capSize,
    };
  }, [vw, vh]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  const isTablet = (vw >= 768 && vw <= 1024) && (vh >= 1024 && vh <= 1366);
  const isSmallHeight = vh < 1080;

  // Faster spring for quicker response
  const springConfig = { stiffness: 80, damping: 25, restDelta: 0.001 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Tightened keyframes for faster animation
  const capKeyframes = isTablet ? [0, 0.1, 0.2, 0.35] : isSmallHeight ? [0, 0.08, 0.16, 0.28] : [0, 0.06, 0.12, 0.2];
  const capEndKeyframe = isTablet ? 0.35 : isSmallHeight ? 0.28 : 0.2;
  const textKeyframes = isTablet ? [0.2, 0.4] : isSmallHeight ? [0.16, 0.35] : [0.12, 0.25];
  const echoKeyframes = isTablet ? [0.35, 0.6] : isSmallHeight ? [0.28, 0.5] : [0.2, 0.35];

  const redCapX = useTransform(
    smoothProgress,
    capKeyframes,
    animationConfig.redCapX.map(v => `${v}px`)
  );
  const redCapY = useTransform(
    smoothProgress,
    [0, capEndKeyframe],
    animationConfig.redCapY.map(v => `${v}px`)
  );
  const redCapRotate = useTransform(smoothProgress, [0, capEndKeyframe], [-20, 0]);

  const blueCapX = useTransform(
    smoothProgress,
    capKeyframes,
    animationConfig.blueCapX.map(v => `${v}px`)
  );
  const blueCapY = useTransform(
    smoothProgress,
    [0, capEndKeyframe],
    animationConfig.blueCapY.map(v => `${v}px`)
  );
  const blueCapRotate = useTransform(smoothProgress, [0, capEndKeyframe], [20, 0]);

  const textOpacity = useTransform(smoothProgress, textKeyframes, [0.8, 1]);
  const textScale = useTransform(smoothProgress, textKeyframes, [0.95, 1]);

  const echoInnerTopY = useTransform(smoothProgress, echoKeyframes, ["0%", "-45%"]);
  const echoInnerBottomY = useTransform(smoothProgress, echoKeyframes, ["0%", "45%"]);
  const echoOpacityInner = useTransform(smoothProgress, echoKeyframes, [0, 0.8]);

  const echoOuterTopY = useTransform(smoothProgress, echoKeyframes, ["0%", "-120%"]);
  const echoOuterBottomY = useTransform(smoothProgress, echoKeyframes, ["0%", "120%"]);
  const echoOpacityOuter = useTransform(smoothProgress, echoKeyframes, [0, 0.8]);

  const headingClassName = "text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-[150px]";

  // Reduced height multipliers for faster scrolling
  const containerHeight = useMemo(() => {
    const isTablet = (vw >= 768 && vw <= 1024) && (vh >= 1024 && vh <= 1366);

    if (vw < 500) return '200vh';
    if (vw < 768) return '250vh';
    if (isTablet) return '300vh';
    if (vw < 1024) return '200vh';
    return '300vh';
  }, [vw, vh]);

  // Return simple static heading for mobile
  if (isMobile) {
    return (
      <section className="relative w-full py-20">
        <div className="relative flex h-auto items-center justify-center overflow-hidden">
          {/* Static Red Cap for Mobile */}
          <div className="absolute left-8 top-1/2 -translate-y-1/2 z-0 pointer-events-none">
            <Image
              src={RED_CAP_IMAGE}
              alt="Red Cap"
              width={70}
              height={70}
              className="object-contain drop-shadow-[0_0_15px_rgba(255,50,50,0.4)]"
              priority
            />
          </div>

          {/* Static Blue Cap for Mobile */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 z-0 pointer-events-none">
            <Image
              src={BLUE_CAP_IMAGE}
              alt="Blue Cap"
              width={70}
              height={70}
              className="object-contain drop-shadow-[0_0_15px_rgba(50,100,255,0.4)]"
              priority
            />
          </div>

          <h2 className="relative z-10 text-6xl sm:text-7xl font-bold text-white whitespace-nowrap">
            Sponsors
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative w-full"
      style={{ height: containerHeight }}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">

        {/* Red Cap */}
        <motion.div
          className="absolute z-0 pointer-events-none"
          style={{
            x: redCapX,
            y: redCapY,
            rotate: redCapRotate,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={RED_CAP_IMAGE}
            alt="Red Cap"
            width={animationConfig.capSize}
            height={animationConfig.capSize}
            style={{ width: animationConfig.capSize, height: animationConfig.capSize }}
            className="object-contain drop-shadow-[0_0_30px_rgba(255,50,50,0.6)]"
            priority
            sizes="(max-width: 400px) 60px, (max-width: 500px) 70px, (max-width: 768px) 90px, (max-width: 1280px) 150px, 180px"
          />
        </motion.div>

        {/* Sponsors */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center mx-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.9 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <OutlineLayer
            y={echoOuterTopY}
            opacity={echoOpacityOuter}
            text="Sponsors"
            className={headingClassName}
          />

          <OutlineLayer
            y={echoInnerTopY}
            opacity={echoOpacityInner}
            text="Sponsors"
            className={headingClassName}
          />

          <motion.h2
            style={{ opacity: textOpacity, scale: textScale }}
            className={`relative z-10 whitespace-nowrap font-bold text-white ${headingClassName}`}
          >
            Sponsors
          </motion.h2>

          <OutlineLayer
            y={echoInnerBottomY}
            opacity={echoOpacityInner}
            text="Sponsors"
            className={headingClassName}
          />

          <OutlineLayer
            y={echoOuterBottomY}
            opacity={echoOpacityOuter}
            text="Sponsors"
            className={headingClassName}
          />
        </motion.div>

        {/* Blue Cap */}
        <motion.div
          className="absolute z-20 pointer-events-none"
          style={{
            x: blueCapX,
            y: blueCapY,
            rotate: blueCapRotate,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={BLUE_CAP_IMAGE}
            alt="Blue Cap"
            width={animationConfig.capSize}
            height={animationConfig.capSize}
            style={{ width: animationConfig.capSize, height: animationConfig.capSize }}
            className="object-contain drop-shadow-[0_0_30px_rgba(50,100,255,0.6)]"
            priority
            sizes="(max-width: 400px) 60px, (max-width: 500px) 70px, (max-width: 768px) 90px, (max-width: 1280px) 150px, 180px"
          />
        </motion.div>

      </div>
    </section>
  );
}
