import React from "react";
import Image from "next/image";

interface CardProps {
  title: string;
  description: string;
  color: string;
  baseImage: string;
  hoverImage: string;
  className?: string;
}
 
export const Card: React.FC<CardProps> = ({
  title,
  description,
  color,
  baseImage,
  hoverImage,
  className = "",
}) => {
  return (
    <div
      style={{ "--card-color": color } as React.CSSProperties}
      className={`
        group relative overflow-hidden 
        bg-[#18181b] border border-white/10 
        transition-all duration-300 ease-out cursor-pointer 
        
        /* --- RESPONSIVE SIZES --- */
        /* Mobile: 16rem (256px) | iPad: 20rem (320px) | Desktop: 24rem (384px) */
        size-64 md:size-80 lg:size-96
        
        /* --- NEON HOVER EFFECTS --- */
        hover:border-[var(--card-color)] 
        hover:shadow-[0_0_10px_var(--card-color),0_0_20px_var(--card-color),0_0_40px_var(--card-color)]
        
        ${className}
      `}>
      {/* --- Image Section (Top Right) --- */}
      <div className="absolute top-4 right-4 pointer-events-none">
        {/* Wrapper handles responsive size of the image area */}
        <div className="relative size-40 md:size-52 lg:size-64">
          {/* Base Image */}
          <div className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0">
            <Image
              src={baseImage}
              alt={title}
              fill
              className="object-contain opacity-25"
            />

          </div>
 
          {/* Hover Image */}
          <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Image
              src={hoverImage}
              alt={`${title} active`}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
 
      {/* --- Text Section --- */}
      <div className="absolute inset-y-0 left-4 md:left-6 flex items-center pointer-events-none z-10">
        {/* Track name (default) */}
        <h2
          className="
            font-bold text-white tracking-normal 
            text-left
            text-sm md:text-base lg:text-lg
            leading-5 md:leading-6 lg:leading-7
            max-w-[9rem] md:max-w-[11rem] lg:max-w-[13rem]
            transition-opacity duration-300
            opacity-100 group-hover:opacity-0
          "
        >
          {title}
        </h2>

        {/* Short description on hover */}
        <p
          className="
            absolute
            font-normal text-white
            text-left
            text-xs md:text-sm lg:text-base
            leading-4 md:leading-5 lg:leading-6
            max-w-[11rem] md:max-w-[13rem] lg:max-w-[15rem]
            transition-opacity duration-300
            opacity-0 group-hover:opacity-100
          "
        >
          {description}
        </p>
      </div>
    </div>
  );
};

