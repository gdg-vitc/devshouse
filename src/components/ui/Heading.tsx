"use client";

import React from "react";
import dynamic from "next/dynamic";

const Horizontalhyperboloid = dynamic(() => import("./HorizontalHyperboloid"), { ssr: false });

interface HeadingProps {
  title: string;
  geometry: string;
  textClass?: string;
}

const Heading: React.FC<HeadingProps> = ({ title, textClass, geometry }) => {
  const renderGeometry = () => {
    switch (geometry) {
      case "Horizontalhyperboloid":
        return <Horizontalhyperboloid />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-row font-bold relative z-10 mb-8 w-full items-center justify-center">
      <div className="flex flex-col justify-end items-center pb-1 md:pb-3 z-10 w-full mt-10 min-w-0 sm:min-w-[450px] px-4">
        <p
          className={
            "font-bold text-white mb-8 text-center " +
            (textClass ?? "text-6xl")
          }
        >
          {title}
        </p>
      </div>
      <div className="absolute top-5 left-1/2 -translate-x-1/2  w-full h-full flex items-center justify-center z-0">
        {renderGeometry()}

      </div>
    </div>
  );
};

export default Heading;

