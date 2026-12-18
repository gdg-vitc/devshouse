"use client";

// import { Button } from "@/components/ui/button";
// import { event } from "@/lib/gtag";
import Image from "next/image";
import React from "react";
import { FlipCountdown } from "../CountdownTimer";
// import devfolioLogo from "../images/devfoliologo.svg";
import devshouseBanner from "../images/herodevshousebanner.svg";

type Props = object;

const HeroContent: React.FC<Props> = () => {
  const targetDate = new Date("2027-03-19T14:00:00").getTime();

  // const handleJoinCommunityClick = () => {
  //   event({
  //     action: "join_community_click",
  //     category: "Button Click",
  //     label: "Join the community",
  //     value: 1,
  //   });
  // };

  // const handleRegisterClick = () => {
  //   event({
  //     action: "register_click",
  //     category: "Button Click",
  //     label: "Register on Devfolio",
  //     value: 1,
  //   });
  // };

  return (
    <>
      <div className="flex flex-col justify-center items-center w-full mt-1">
        <div className="relative flex justify-center items-center w-full">
          <span
            className="flex justify-center items-center text-transparent select-text z-10 text-[43px]
          [@media(min-width:400px)]:text-[55px]
          [@media(min-width:500px)]:text-[70px]
          [@media(min-width:640px)]:text-[85px]
          [@media(min-width:740px)]:text-[100px]
          [@media(min-width:900px)]:text-[115px]
          [@media(min-width:999px)]:text-[135px]
          [@media_(min-width:_1024px)]:text-[155px]
          [@media_(min-width:_1440px)]:text-[210px]
          font-hubot-sans-bold leading-none
          bg-gradient-to-r from-[#f8c8d2] via-[#6b60d9] to-[#f89da2] bg-clip-text
          "
          >
            DevsHouse&apos;27
          </span>
          {/*<Image
            src={devshouseBanner}
            alt="DevsHouse banner"
            priority
            width={190}
            placeholder="empty"
            loading="eager"
            className="w-[calc(100%-40px)]"
          />*/}
        </div>

        <div
          className="flex flex-col justify-center items-center text-white max-w-[350px] sm:max-w-[450px] lg:max-w-[700px] mt-6 sm:mt-8
        [@media_(min-width:_1440px)]:max-w-[900px] "
        >
          <div className="max-md:grid grid-cols-3 max-md:gap-x-5 flex justify-start gap-x-8 items-center">
            <span className="col-span-1 font-hubot-sans text-[20px] sm:text-[28px] md:text-[35px] lg:text-[45px] xl:text-[55px]">
              &nbsp;&nbsp;&nbsp;DREAM.
            </span>
            <span className="col-span-1 font-hubot-sans text-[20px] sm:text-[28px] md:text-[35px] lg:text-[45px] xl:text-[55px]">
              DEVELOP.
            </span>
            <span className="col-span-1 font-hubot-sans text-[20px] sm:text-[28px] md:text-[35px] lg:text-[45px] xl:text-[55px]">
              DELIVER.
            </span>
          </div>
          <div
            className="max-md:text-base md:text-[25px] text-center font-hubot-sans-reg mt-4
           max-md:px-4 w-[80%]
           [@media(min-width:740px)]:text-[22px]
           [@media_(min-width:_1440px)]:text-[28px] "
          >
            DevsHouse &apos;27 is a{" "}
            <span className="text-[#5B8EFF]">National-level</span> hackathon
            where students from colleges across the country will have{" "}
            <span className="text-[#FACC15]">36 hours</span> to develop
            real-world solutions using a range of cutting-edge tech stacks{" "}
            <span className="text-[#FF0000]"> from 19th-21st March</span>
          </div>
        </div>

        <div className="flex justify-center items-center text-white w-full md:max-w-[1075px] px-0 text-center mt-8 sm:mt-12 mb-4">
          <FlipCountdown targetTime={targetDate} />
        </div>
        <div className="flex justify-center items-center text-white w-full px-0 text-center mt-8 sm:mt-12">
          <span className="font-hubot-sans text-[20px] sm:text-[28px] md:text-[35px] lg:text-[45px] xl:text-[55px]">
            REGISTRATIONS ARE NOT OPEN YET
          </span>
        </div>
      </div>
    </>
  );
};

export default HeroContent;
