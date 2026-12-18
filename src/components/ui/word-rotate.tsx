"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionStyle } from "framer-motion";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
});

type CountdownTimerProps = {
  targetTime: number;
};

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetTime }) => {
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    return Math.max(Math.floor((targetTime - now) / 1000), 0);
  };

  const [timeLeft, setTimeLeft] = useState<number>(calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(interval);
          return 0;
        }
        return calculateTimeLeft();
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400).toString().padStart(2, "0");
    const hours = Math.floor((seconds % 86400) / 3600).toString().padStart(2, "0");
    const minutes = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    return `${days}d : ${hours}h : ${minutes}m`;
  };

  const timeString = mounted ? formatTime(timeLeft) : "00d : 00h : 00m";

  // --- STYLING ---
  
  // 1. Center Text: Brighter, sharper outline
  const mainTextStyle: MotionStyle = {
    color: "transparent",
    WebkitTextStroke: "1px rgba(255, 255, 255, 0.8)", // Bright and sharp
  };

  // 2. Ghost Text: Dimmer outline
  const ghostTextStyle: React.CSSProperties = {
    color: "transparent",
    WebkitTextStroke: "1px rgba(255, 255, 255, 0.3)", // Much dimmer stroke
  };

  const variants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  if (!mounted) return null;

  return (
    <div className={`w-full flex justify-center items-center ${syne.className}`}>
      <div className="relative h-[120px] sm:h-[180px] md:h-[240px] flex flex-col items-center justify-center overflow-hidden select-none">
        
        {/* --- TOP GHOST --- */}
        {/* Changed: Increased blur (blur-sm), reduced opacity (opacity-20), added mask-image to fade it out upward */}
        <div 
          className="absolute -top-6 sm:-top-10 opacity-20 blur-sm pointer-events-none"
          style={{
            ...ghostTextStyle,
            maskImage: "linear-gradient(to top, black 20%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 100%)"
          }}
        >
          <span className="text-[50px] sm:text-[90px] md:text-[120px] font-bold leading-none">
            {timeString}
          </span>
        </div>

        {/* --- MIDDLE (Active) --- */}
        <div className="z-10 relative">
          <AnimatePresence mode="wait">
            <motion.h1
              key={timeString}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: "backOut" }} // backOut gives it a nice 'snap'
              className="font-bold text-[50px] sm:text-[90px] md:text-[120px] leading-none tracking-tight"
              style={mainTextStyle}
            >
              {timeString}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* --- BOTTOM GHOST --- */}
        {/* Changed: Increased blur (blur-sm), reduced opacity (opacity-20), added mask-image to fade it out downward */}
        <div 
          className="absolute -bottom-6 sm:-bottom-10 opacity-20 blur-sm pointer-events-none"
          style={{
            ...ghostTextStyle,
            maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent 100%)"
          }}
        >
          <span className="text-[50px] sm:text-[90px] md:text-[120px] font-bold leading-none">
            {timeString}
          </span>
        </div>
        
      </div>
    </div>
  );
};

export default CountdownTimer;