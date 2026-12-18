"use client";

import React, { useEffect, useState } from "react";
import { Card } from "./card";
import TracksAnimation from "./animation";
import { motion, useAnimate, AnimationPlaybackControls } from "framer-motion";
import { tracks } from "@/data/tracks";

// Map track data to card visuals in one place
const cardsData = [
  {
    trackKey: "FinTech",
    color: "#EC4899",
    base: require("@/components/tracks/icons/fin-0.svg"),
    hover: require("@/components/tracks/icons/fin-1.svg"),
  },
  {
    trackKey: "AR/VR",
    color: "#3B82F6",
    base: require("@/components/tracks/icons/arvr-0.svg"),
    hover: require("@/components/tracks/icons/arvr-1.svg"),
  },
  {
    trackKey: "Blockchain and DApps",
    color: "#A855F7",
    base: require("@/components/tracks/icons/dapps-0.svg"),
    hover: require("@/components/tracks/icons/dapps-1.svg"),
  },
  {
    trackKey: "Environmental Sustainability",
    color: "#22C55E",
    base: require("@/components/tracks/icons/env-sus-0.svg"),
    hover: require("@/components/tracks/icons/env-sus-1.svg"),
  },
  {
    trackKey: "IoT and Smart Devices",
    color: "#F97316",
    base: require("@/components/tracks/icons/iot-0.svg"),
    hover: require("@/components/tracks/icons/iot-1.svg"),
  },
  {
    trackKey: "Open Innovation",
    color: "#EAB308",
    base: require("@/components/tracks/icons/open-0.svg"),
    hover: require("@/components/tracks/icons/open-1.svg"),
  },
];

const Tracks = () => {
  // 1. Setup the scope for the animation
  const [scope, animate] = useAnimate();

  // 2. State to track the animation controls instance
  const [animationControl, setAnimationControl] =
    useState<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    // 3. Start the animation: Move x from 0% to -50% (halfway, because list is doubled)
    const controls = animate(
      scope.current,
      { x: "-50%" },
      {
        duration: 20, // Adjust speed: Higher = Slower
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop", // Ensures it snaps back to 0% instantly
      }
    );

    setAnimationControl(controls);

    // Cleanup on unmount
    return () => controls.stop();
  }, [animate, scope]);

  return (
    <>
      <TracksAnimation />
      <div className="w-full lg:section-spacing bg-[#000] overflow-hidden">
        {/* 4. The Moving Container */}
        <motion.div
          ref={scope}
          className="flex w-max"
          // 5. Pause/Play handlers
          onMouseEnter={() => animationControl?.pause()}
          onMouseLeave={() => animationControl?.play()}>
          {/* Render the list twice to create the seamless loop illusion */}
          {[...cardsData, ...cardsData].map((item, index) => {
            const track = tracks.find((t) => t.title === item.trackKey);
            return (
              <div key={index} className="flex-shrink-0">
                <Card
                  title={track ? track.title : item.trackKey}
                  description={track ? track.shortDescription : item.trackKey}
                  color={item.color}
                  baseImage={item.base}
                  hoverImage={item.hover}
                />
              </div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

export default Tracks;
