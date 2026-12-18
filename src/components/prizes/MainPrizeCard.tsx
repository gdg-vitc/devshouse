import Image from "next/image";
import { Hubot_Sans } from "next/font/google";

const hubot = Hubot_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
});

type MainPrizeProp = {
  src: string; // image src link
  width: number;
  height: number;
  price: string; // Ex: 30,000
  alt: string; // 1st, 2nd or 3rd
};

export default function MainPrizeCard({ src, width, height, price, alt }: MainPrizeProp) {
  return (
    <div className="flex flex-col justify-end">
      <div className="text-center text-white text-xs font-bold md:text-[24px] whitespace-nowrap">
        <h1
          className={`font-bold ${
            alt === "1st" ? "text-2xl md:text-7xl md:mr-5" : "text-xl md:text-5xl"
          }`}
        >
          {/* superscript */}
          {alt.slice(0, 1)}
          <sup>{alt.slice(1)}</sup> Prize
        </h1>
      </div>
      <Image 
        src={src} 
        alt={`${alt} place`} 
        width={width} 
        height={height}
        loading="lazy"
        sizes="(max-width: 768px) 250px, 300px"
      />
      <div className="text-center text-white text-xs font-bold md:text-[24px] whitespace-nowrap">
        {/* <h1>INR {price}</h1> */}
        <h1 className="font-bold text-xl md:text-5xl mt-6" style={hubot.style}>
          {price}
        </h1>
      </div>
    </div>
  );
}
