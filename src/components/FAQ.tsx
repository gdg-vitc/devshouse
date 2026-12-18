"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React, { useRef } from "react";
import Image from "next/image";
import FAQData from "./FAQData";
import { Hubot_Sans } from "next/font/google";
import StarSVG from "../../public/faq-star.svg";
import RedStarSVG from "../../public/red-star.svg";
import EchoText from "./ui/EchoText";
import { motion, useScroll, useTransform } from "framer-motion";
import { useIsMobile } from "@/hooks/use-is-mobile";

const Hubot = Hubot_Sans({ weight: ["400", "500", "700"], subsets: ["latin"] });

const FAQ = () => {
  const containerRef = useRef(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["330%", "-75%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["-330%", "75%"]);

  const bubbleColorClasses = {
    red: "filter-red",
    blue: "filter-blue",
    yellow: "filter-yellow",
    green: "filter-green",
  };

  const items = FAQData.map((props) => (
    <div key={`faq-${props.key}`}>
      <Accordion type="single" collapsible>
        <AccordionItem className="bg-black" value={props.question}>
          <AccordionTrigger className={`text-white text-left hover:bg-inherit`}>
            <div
              className={`flex w-full bg-white text-black ${Hubot.className} font-medium mr-4 md:text-2xl text-[0.8rem] items-center`}
            >
              <Image
                src={StarSVG}
                alt="bubbles"
                className={`scale-125 p-2 mr-4 bg-black ${bubbleColorClasses[props.color as keyof typeof bubbleColorClasses]}`}
              />
              <h2>{props.question}</h2>
            </div>
          </AccordionTrigger>
          <AccordionContent className={``}>
            <p
              className={`${Hubot.className} font-normal p-5 md:md:text-lg text-[0.8rem] bg-white text-black`}
            >
              {props.answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ));

  return (
    <>
      <section ref={containerRef} className="section-spacing lg:pb-[5vh]">
        {/* Mobile/tablet static heading */}
        {isMobile && (
          <div className="py-8">
            <div className="flex items-center justify-center overflow-hidden gap-4">
              <Image
                src={RedStarSVG}
                alt="Star"
                width={64}
                height={64}
                className="w-16 h-auto"
                loading="lazy"
              />

              <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
                FAQs
              </h1>

              <Image
                src={RedStarSVG}
                alt="Star"
                width={64}
                height={64}
                className="w-16 h-auto"
                loading="lazy"
              />
            </div>
          </div>
        )}

        {/* Desktop scroll animation */}
        {!isMobile && (
          <div className="hidden lg:block relative min-h-[300vh]">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
              <div className="flex items-center space-x-20">
                <motion.div style={{ x: leftX }} className="z-20 w-32 h-auto">
                  <Image
                    src={RedStarSVG}
                    alt="Star"
                    width={128}
                    height={128}
                    className="w-32 h-auto"
                    loading="lazy"
                  />
                </motion.div>

                <EchoText
                  text="FAQs"
                  scrollYProgress={scrollYProgress}
                  className="text-6xl md:text-[192px] font-[Hubot Sans]"
                />

                <motion.div style={{ x: rightX }} className="z-20 w-32 h-auto">
                  <Image
                    src={RedStarSVG}
                    alt="Star"
                    width={128}
                    height={128}
                    className="w-32 h-auto"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        )}
      </section>

      <section
        id="faq"
        className="w-full flex flex-col justify-center items-center mb-12"
      >
        <div className="w-full mt-0 max-w-4xl space-y-4 z-20 px-4">{items}</div>
      </section>
    </>
  );
};

export default FAQ;
