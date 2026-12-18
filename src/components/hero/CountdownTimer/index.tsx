"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionStyle } from "framer-motion";

type FlipCountdownProps = {
  targetTime: number;
};

export const FlipCountdown: React.FC<FlipCountdownProps> = ({ targetTime }) => {
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    return Math.max(Math.floor((targetTime - now) / 1000), 0);
  };

  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
      .toString()
      .padStart(2, "0");
    const hours = Math.floor((seconds % 86400) / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((seconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    return `${days}d : ${hours}h : ${minutes}m`;
  };

  const timeString = formatTime(timeLeft);

  // Active text style - bright and sharp
  const activeTextStyle: MotionStyle = {
    color: "transparent",
    WebkitTextStroke: "2px rgba(255, 255, 255, 0.9)",
    fontFamily: "var(--font-hubot-sans), 'Hubot Sans', system-ui, sans-serif",
  };

  // Ghost layers - visible but subtle
  const ghostTextStyle: React.CSSProperties = {
    color: "transparent",
    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.65)",
    fontFamily: "var(--font-hubot-sans), 'Hubot Sans', system-ui, sans-serif",
  };

  // Flip animation variants
  const flipVariants = {
    initial: {
      rotateX: -90,
      opacity: 0,
      scale: 0.92,
    },
    animate: {
      rotateX: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      rotateX: 90,
      opacity: 0,
      scale: 0.92,
      transition: {
        duration: 0.6,
        ease: [0.7, 0, 0.84, 0],
      },
    },
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="w-full flex justify-center items-center font-bold">
      <div
        className="relative flex flex-col items-center justify-center select-none"
        style={{
          height: "clamp(180px, 28vw, 360px)",
          perspective: "2000px",
        }}
      >
        {/* Top Ghost Layer */}
        <div
          className="absolute pointer-events-none z-0"
          style={{
            ...ghostTextStyle,
            top: "-8%",
            filter: "blur(0.8px)",
            opacity: 0.85,
          }}
        >
          <div
            className="leading-none tracking-tight font-hubot-sans"
            style={{
              fontSize: "clamp(50px, 12vw, 140px)",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 35%, transparent 85%)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 35%, transparent 85%)",
            }}
          >
            {timeString}
          </div>
        </div>

        {/* Active Timer with Flip Animation */}
        <div
          className="z-20 relative"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.h1
              key={timeString}
              variants={flipVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="leading-none tracking-tight font-hubot-sans"
              style={{
                ...activeTextStyle,
                fontSize: "clamp(50px, 12vw, 140px)",
                transformStyle: "preserve-3d",
              }}
            >
              {timeString}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Bottom Ghost Layer */}
        <div
          className="absolute pointer-events-none z-0"
          style={{
            ...ghostTextStyle,
            bottom: "-20%",
            filter: "blur(1.5px)",
            opacity: 0.65,
          }}
        >
          <div
            className="leading-none tracking-tight font-hubot-sans"
            style={{
              fontSize: "clamp(50px, 12vw, 140px)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 40%, transparent 90%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 40%, transparent 90%)",
            }}
          >
            {timeString}
          </div>
        </div>
      </div>
    </div>
  );
};
