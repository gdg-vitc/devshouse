"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";


const RED_CAP_IMAGE = "/redcap.png";
const BLUE_CAP_IMAGE = "/bluecap.png";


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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const redCapX = useTransform(
    scrollYProgress,
    [0, 0.1, 0.2, 0.3],
    ["-80px", "-150px", "-280px", "-360px"]
  );
  const redCapY = useTransform(
    scrollYProgress,
    [0, 0.3],
    ["30px", "-45px"]
  );
  const redCapRotate = useTransform(scrollYProgress, [0, 0.3], [-20, 0]);

  const blueCapX = useTransform(
    scrollYProgress,
    [0, 0.1, 0.2, 0.3],
    ["80px", "160px", "250px", "360px"]
  );
  const blueCapY = useTransform(
    scrollYProgress,
    [0, 0.3],
    ["-60px", "60px"]
  );
  const blueCapRotate = useTransform(scrollYProgress, [0, 0.3], [20, 0]);

  
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 1]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.4], [0.95, 1]);


  const echoInnerTopY = useTransform(scrollYProgress, [0.4, 0.8], ["0%", "-45%"]);
  const echoInnerBottomY = useTransform(scrollYProgress, [0.4, 0.8], ["0%", "45%"]);
  const echoOpacityInner = useTransform(scrollYProgress, [0.4, 0.8], [0, 0.8]);

 
  const echoOuterTopY = useTransform(scrollYProgress, [0.4, 0.8], ["0%", "-120%"]);
  const echoOuterBottomY = useTransform(scrollYProgress, [0.4, 0.8], ["0%", "120%"]);
  const echoOpacityOuter = useTransform(scrollYProgress, [0.4, 0.8], [0, 0.8]);

  const headingClassName = "text-6xl md:text-8xl lg:text-[150px] font-hubot-sans";

  return (
    <section ref={containerRef} className="relative h-[300vh] w-[500vw]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        
        {/* Red Cap */}
        <motion.div
          className="absolute z-0 pointer-events-none"
          style={{
            x: redCapX,
            y: redCapY,
            rotate: redCapRotate,
          }}
        >
          <Image
            src={RED_CAP_IMAGE}
            alt="Red Cap"
            width={180}
            height={180}
            className="w-24 h-24 md:w-32 md:h-32 lg:w-44 lg:h-44 object-contain drop-shadow-[0_0_30px_rgba(255,50,50,0.6)]"
            priority
          />
        </motion.div>

        {/* Sponsors*/}
        <div className="relative z-10 flex flex-col items-center justify-center mx-4">
          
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
        </div>

        {/* Blue Cap */}
        <motion.div
          className="absolute z-20 pointer-events-none"
          style={{
            x: blueCapX,
            y: blueCapY,
            rotate: blueCapRotate,
          }}
        >
          <Image
            src={BLUE_CAP_IMAGE}
            alt="Blue Cap"
            width={180}
            height={180}
            className="w-24 h-24 md:w-32 md:h-32 lg:w-44 lg:h-44 object-contain drop-shadow-[0_0_30px_rgba(50,100,255,0.6)]"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}

export default SponsorAnimation;