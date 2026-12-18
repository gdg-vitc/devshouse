"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, MotionValue, useInView, useSpring } from "framer-motion";
import Image from "next/image";
import useWindowSize from "@/hooks/use-window-size";


const RED_CAP_IMAGE = "/redcap.png";
const BLUE_CAP_IMAGE = "/bluecap.png";


function calculateCapXPositions(vw: number, direction: "left" | "right") {

  const baseUnit = vw < 500 ? 0.12 : vw < 768 ? 0.10 : vw < 1024 ? 0.08 : 0.06;
  
  const multiplier = direction === "left" ? -1 : 1;
  
  // Calculate 4 keyframe positions
  const start = baseUnit * vw * multiplier * 0.8;
  const mid1 = baseUnit * vw * multiplier * 1.5;
  const mid2 = baseUnit * vw * multiplier * 2.5;
  const end = baseUnit * vw * multiplier * 3.5;
  
  return [start, mid1, mid2, end];
}


function calculateCapYPositions(vh: number, direction: "up" | "down") {
  const baseUnit = vh < 700 ? 0.02 : vh < 900 ? 0.03 : 0.04;
  
  if (direction === "up") {  
    return [baseUnit * vh, -baseUnit * vh * 1.2];
  } else {
    return [-baseUnit * vh * 1.5, baseUnit * vh * 1.2];
  }
}

/*height based on view port*/
function calculateContainerHeight(vw: number, vh: number): number {
 
  if (vw < 810 || vh < 1080) {
    return 80; 
  } else if (vw < 500 || vh < 700) {
    return 100;
  } else if (vw < 768) {
    return 120;
  } else if (vw < 1024) {
    return 130;
  } else {
    return 140;
  }
}

/*cap size based on width*/ 
function calculateCapSize(vw: number): number {
  if (vw < 400) return 60;
  if (vw < 500) return 70;
  if (vw < 768) return 90;
  if (vw < 1024) return 120;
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
    once: false,
    margin: "-20% 0px -20% 0px" 
  });
  
  
  const vw = width || 1024;
  const vh = height || 768;

  
  const animationConfig = useMemo(() => {
    const redCapXPositions = calculateCapXPositions(vw, "left");
    const blueCapXPositions = calculateCapXPositions(vw, "right");
    const redCapYPositions = calculateCapYPositions(vh, "up");
    const blueCapYPositions = calculateCapYPositions(vh, "down");
    const containerHeightVh = calculateContainerHeight(vw, vh);
    const capSize = calculateCapSize(vw);

    return {
      redCapX: redCapXPositions,
      blueCapX: blueCapXPositions,
      redCapY: redCapYPositions,
      blueCapY: blueCapYPositions,
      containerHeight: containerHeightVh,
      capSize,
    };
  }, [vw, vh]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"], 
  });
  
  
  const springConfig = { stiffness: 50, damping: 20, restDelta: 0.001 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const redCapX = useTransform(
    smoothProgress,
    [0, 0.08, 0.15, 0.25],
    animationConfig.redCapX.map(v => `${v}px`)
  );
  const redCapY = useTransform(
    smoothProgress,
    [0, 0.25],
    animationConfig.redCapY.map(v => `${v}px`)
  );
  const redCapRotate = useTransform(smoothProgress, [0, 0.25], [-20, 0]);

  const blueCapX = useTransform(
    smoothProgress,
    [0, 0.08, 0.15, 0.25],
    animationConfig.blueCapX.map(v => `${v}px`)
  );
  const blueCapY = useTransform(
    smoothProgress,
    [0, 0.25],
    animationConfig.blueCapY.map(v => `${v}px`)
  );
  const blueCapRotate = useTransform(smoothProgress, [0, 0.25], [20, 0]);

  const textOpacity = useTransform(smoothProgress, [0.15, 0.3], [0.8, 1]);
  const textScale = useTransform(smoothProgress, [0.15, 0.3], [0.95, 1]);

  const echoInnerTopY = useTransform(smoothProgress, [0.25, 0.45], ["0%", "-45%"]);
  const echoInnerBottomY = useTransform(smoothProgress, [0.25, 0.45], ["0%", "45%"]);
  const echoOpacityInner = useTransform(smoothProgress, [0.25, 0.45], [0, 0.8]);

  const echoOuterTopY = useTransform(smoothProgress, [0.25, 0.45], ["0%", "-120%"]);
  const echoOuterBottomY = useTransform(smoothProgress, [0.25, 0.45], ["0%", "120%"]);
  const echoOpacityOuter = useTransform(smoothProgress, [0.25, 0.45], [0, 0.8]);


  const headingClassName = "text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[150px] font-hubot-sans";

  return (
    <section 
      ref={containerRef} 
      className="relative w-full sticky "
      style={{ height: `${animationConfig.containerHeight}vh` }}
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
          transition={{ duration: 0.5 }}
        >
          <Image
            src={RED_CAP_IMAGE}
            alt="Red Cap"
            width={animationConfig.capSize}
            height={animationConfig.capSize}
            style={{ width: animationConfig.capSize, height: animationConfig.capSize }}
            className="object-contain drop-shadow-[0_0_30px_rgba(255,50,50,0.6)]"
            priority
          />
        </motion.div>

        {/* Sponsors */}
        <motion.div 
          className="relative z-10 flex flex-col items-center justify-center mx-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.9 }}
          transition={{ duration: 0.6, delay: 0.2 }}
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
          transition={{ duration: 0.5 }}
        >
          <Image
            src={BLUE_CAP_IMAGE}
            alt="Blue Cap"
            width={animationConfig.capSize}
            height={animationConfig.capSize}
            style={{ width: animationConfig.capSize, height: animationConfig.capSize }}
            className="object-contain drop-shadow-[0_0_30px_rgba(50,100,255,0.6)]"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}

export default SponsorAnimation;