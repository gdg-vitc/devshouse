import React from "react";
import HeroBG from "../HeroBG";
import HeroContent from "../HeroContent";


const Hero = () => {
  return (
    <div className="relative w-full">
      <div className="relative w-full ">
        <HeroBG>
          <div className="flex flex-col ">
            <div className="container mx-auto w-full flex justify-center items-start mb-20">
              <HeroContent />
            </div>
          </div>
        </HeroBG>
      </div>
    </div>
  );
};

export default Hero;
