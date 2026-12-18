"use client";
//refer to the use of the EchoText.tsx component in the @/component/AboutUs.tsx
import React from "react";
import { motion, useTransform, MotionValue } from "framer-motion";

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

interface EchoTextProps {
  text: string;
  scrollYProgress: MotionValue<number>;
  className?: string;
}

export default function EchoText({
  text,
  scrollYProgress,
  className = "",
}: EchoTextProps) {
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 1]);

  const echoInnerTopY = useTransform(
    scrollYProgress,
    [0.4, 0.8],
    ["0%", "-45%"]
  );
  const echoInnerBottomY = useTransform(
    scrollYProgress,
    [0.4, 0.8],
    ["0%", "45%"]
  );
  const echoOpacityInner = useTransform(scrollYProgress, [0.4, 0.8], [0, 0.8]);

  const echoOuterTopY = useTransform(
    scrollYProgress,
    [0.4, 0.8],
    ["0%", "-120%"]
  );
  const echoOuterBottomY = useTransform(
    scrollYProgress,
    [0.4, 0.8],
    ["0%", "120%"]
  );
  const echoOpacityOuter = useTransform(scrollYProgress, [0.4, 0.8], [0, 0.8]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center mx-4">
      <OutlineLayer
        y={echoOuterTopY}
        opacity={echoOpacityOuter}
        text={text}
        className={className}
      />

      <OutlineLayer
        y={echoInnerTopY}
        opacity={echoOpacityInner}
        text={text}
        className={className}
      />

      <motion.h2
        style={{ opacity: textOpacity, scale: textScale }}
        className={`relative z-10 whitespace-nowrap font-bold text-white ${className}`}
      >
        {text}
      </motion.h2>

      <OutlineLayer
        y={echoInnerBottomY}
        opacity={echoOpacityInner}
        text={text}
        className={className}
      />

      <OutlineLayer
        y={echoOuterBottomY}
        opacity={echoOpacityOuter}
        text={text}
        className={className}
      />
    </div>
  );
}
