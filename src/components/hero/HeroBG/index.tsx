import Image from "next/image";
import GdgImg1svg from "../images/gdgimg1.svg";
import GdgImg2svg from "../images/gdgimg2.svg";
import React from "react";

type Props = {
  children: React.ReactNode;
};

const HeroBG = ({ children }: Props) => {
  return (
    <div className="bg-black relative z-0 flex flex-col justify-between w-full ">
      <div className="absolute inset-0 w-full overflow-hidden pointer-events-none">
        <div className="w-full">
          <Image
            src={GdgImg1svg}
            alt="bg-asset"
            width={204}
            placeholder="empty"
            loading="lazy"
            className="-z-10 absolute -rotate-15  
            top-[220px] left-[0]
            sm:w-[234px] sm:top-[200px] sm:left-[0]
            md:w-[284px] md:top-[200px] md:left-[-15px]
            lg:w-[327px] lg:top-[230px] lg:left-[0]
            xl:w-[450px] xl:top-[240px] xl:left-[0]
            opacity-70"
          />

          <Image
            src={GdgImg2svg}
            alt="bg-asset"
            width={132}
            placeholder="empty"
            loading="lazy"
            className="
            -z-10 absolute top-[220px] right-[0]
            sm:w-[163px] sm:top-[200px] sm:right-[0]
            md:w-[194px] md:top-[200px] md:right-[-15]
            lg:w-[229px] lg:top-[230px] lg:right-[0]
            xl:w-[308px] xl:top-[240px] xl:right-[0]
            opacity-90"
          />
        </div>
      </div>
      <div className="mt-[100px] pb-[100px] relative z-10">{children}</div>
    </div>
  );
};

export default HeroBG;
