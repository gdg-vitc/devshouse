"use client";

import Image, { StaticImageData } from "next/image";

import devfolio from "@/../public/sponsors/Devfolio.webp";
import ethindia from "@/../public/sponsors/ethindia.webp";
import myop from "@/../public/sponsors/myop.png";
import itl from "@/../public/sponsors/itl.webp";
import cc from "@/../public/sponsors/topaz/cc.svg";
import certifyi from "@/../public/sponsors/topaz/certifyi.png";
import windsurf from "@/../public/sponsors/topaz/Windsurf-black-wordmark.png";

import { SponsorAnimation } from "../SponsorAnimation";
import { Hubot_Sans } from "next/font/google";

const hubotsans = Hubot_Sans({ subsets: ["latin"] });

export default function Sponsor() {
  return (
    <div
      id="sponsors"
      className={`flex flex-col justify-center items-center w-full ${hubotsans.className} `}
    >
      <div className="w-full">
        <SponsorAnimation />
      </div>

      {/* <div className="mt-0 sm:mt-0 md:mt-0 lg:mt-4">
        <SponsorMarquee />
      </div> */}

      {/* ------------------------- RUBY ------------------------- */}
      <div className="flex flex-col items-center w-full mt-[2vh]">
        <h2 className="text-[9vh] md:text-[12vh] lg:text-[16vh] font-bold bg-gradient-to-b from-[#6F00FF] to-[#36007C] text-transparent bg-clip-text mb-4 md:mb-6 lg:mb-8">
          Sapphire
        </h2>

        <div className="flex flex-col md:flex-row justify-center mt-2 md:mt-4 space-y-6 md:space-x-8 md:space-y-0">
          <SponserButton
            link="https://devshouse27.devfolio.co/"
            icon={devfolio}
            company=""
            glow="purple"
            alt="DEVFOLIO LOGO"
          />
          {/*<SponserButton
            link="https://idealtechlabs.com/"
            icon={itl}
            company=""
            glow="purple"
          />*/}
        </div>
      </div>

      {/* ------------------------- EMERALD ------------------------- */}
      <div className="flex flex-col items-center w-full mt-[2vh]">
        <h2 className="text-[9vh] md:text-[12vh] lg:text-[16vh] font-bold bg-gradient-to-b from-[#00FF88] to-[#00994D] text-transparent bg-clip-text mb-4 md:mb-6 lg:mb-8">
          Emerald
        </h2>

        <div className="flex justify-center mt-2 md:mt-4 ">
          <SponserButton
            link="https://ethindia.co/"
            icon={ethindia}
            company=""
            glow="green"
          />
        </div>
      </div>

      {/*<div className="flex flex-col items-center w-full mt-[2vh]">
        <h2 className="text-[9vh] md:text-[12vh] lg:text-[16vh] font-bold bg-gradient-to-b from-[#F9C74F] to-[#C77D00] text-transparent bg-clip-text mb-4 md:mb-6 lg:mb-8">
          Topaz
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-center mt-2 md:mt-4 space-y-6 md:space-y-0 md:space-x-8">
          <SponserButton link="https://codecrafters.io/" icon={cc} company="" glow="yellow" />
          <SponserButton icon={certifyi} company="" glow="yellow" />
          <SponserButton link="https://windsurf.com/" icon={windsurf} company="" glow="yellow" />
        </div>
      </div>

      <div className="flex flex-col items-center w-full mt-[2vh] text-center">
        <h2 className="text-[7vh] md:text-[12vh] lg:text-[12vh] font-bold bg-gradient-to-b from-[#e61a73] to-[#bd165e] text-transparent bg-clip-text mb-4 md:mb-6 lg:mb-8">
          Fragnance Partner
        </h2>

        <div className="flex justify-center mt-2 md:mt-4">
          <SponserButton
            link="https://myop.in/"
            icon={myop}
            company=""
            black
            glow="red"
          />
        </div>
      </div>*/}
    </div>
  );
}

interface ButtonProps {
  icon: StaticImageData;
  company: string;
  glow?: "purple" | "red" | "green" | "yellow" | "orange";
  link?: string;
  black?: boolean;
  alt?: string;
}

function SponserButton({
  icon,
  link,
  company,
  glow = "purple",
  black = false,
  alt = "Sponsor logo",
}: ButtonProps) {
  const glowColor =
    glow === "red"
      ? "bg-red-500"
      : glow === "green"
        ? "bg-green-500"
        : glow === "yellow"
          ? "bg-yellow-500"
          : glow === "orange"
            ? "bg-orange-500"
            : "bg-purple-600";
  const hasText = company.trim().length > 0;

  return (
    <div className="relative group">
      <span
        className={`pointer-events-none absolute -inset-1 ${glowColor} blur-md
          opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10
        `}
      />

      <a
        href={link ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="
          relative z-10
          flex items-center justify-center
          bg-white text-black
          overflow-hidden
          transition-transform duration-300

          w-[260px] h-[110px]
          md:w-[420px] md:h-[150px]
        "
      >
        {hasText ? (
          <>
            <div className="flex items-center justify-center w-20 h-20 md:w-28 md:h-28">
              <Image
                src={icon}
                alt={`${company} logo`}
                className="object-contain"
              />
            </div>

            <span
              className="
                ml-4
                text-lg md:text-4xl
                font-semibold
                transition-transform duration-300
                -translate-x-2 md:-translate-x-6
                group-hover:-translate-x-4 md:group-hover:-translate-x-10
              "
            >
              {company}
            </span>
          </>
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center p-6 ${black ? "bg-black" : "bg-white"}`}
          >
            <Image
              src={icon}
              alt={alt}
              className="object-contain w-full h-full"
            />
          </div>
        )}
      </a>
    </div>
  );
}
