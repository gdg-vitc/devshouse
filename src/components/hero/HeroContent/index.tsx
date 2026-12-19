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
        <div className="flex justify-center items-center w-full mt-8 sm:mt-12">
          {/*<a
            href="https://devshouse27.devfolio.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 h-[44px] w-[312px] rounded-[4px] bg-[#3770FF] text-white text-base font-medium"
          >
            <svg
              width="18"
              height="20"
              viewBox="0 0 37 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M36.1799 21.8393C36.1799 31.1993 29.1599 38.8193 20.2799 39.5993C20.2799 39.5993 8.81986 39.8993 5.03986 39.5393C3.59986 39.3593 2.39986 38.4593 1.85986 37.1393C2.39986 37.3793 2.93986 37.5593 3.53986 37.6193C4.79986 37.7393 6.89986 37.7993 9.83986 37.7993C14.1599 37.7993 18.8999 37.6793 18.8999 37.6793H18.9599C23.6999 37.2593 28.0799 35.0993 31.1999 31.5593C33.8999 28.5593 35.6399 24.7793 36.1199 20.8193C36.1799 21.1193 36.1799 21.4793 36.1799 21.8393Z"
                fill="white"
              />
              <path
                d="M34.8 17.9994C34.8 27.3594 27.78 34.9794 18.84 35.6994C18.84 35.6994 7.38 35.9994 3.6 35.6394C1.56 35.4594 0.06 33.5394 0 31.3794L0.06 4.37938C0.12 2.21938 1.68 0.299377 3.72 0.119377C7.5 -0.180623 18.96 0.179377 18.96 0.179377C27.84 0.959377 34.8 8.63937 34.8 17.9994Z"
                fill="white"
              />
            </svg>
            Apply with Devfolio
          </a>*/}

<div 
	className="apply-button" 
	data-hackathon-slug="devshouse27" 
	data-button-theme="dark"
	style={{ height: "44px", width: "312px"}}
></div>
        </div>
      </div>
    </>
  );
};

export default HeroContent;
