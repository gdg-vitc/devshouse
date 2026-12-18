import Image from "next/image";
import { StaticImageData } from "next/image";
import { Hubot_Sans } from "next/font/google";
import { Linkedin } from "lucide-react";

const hubot = Hubot_Sans({ subsets: ["latin-ext"], weight: "800" });

interface OrgCardProps {
  name: string;
  image: string | StaticImageData;
  linkedin: string;
}

export default function OrgCard({ name, image, linkedin }: OrgCardProps) {
  // Use placeholder for unknown images
  const imageSrc = image === "unknown" ? "/organizers/placeholder.svg" : image;
  const linkedinUrl = linkedin === "unknown" ? "#" : linkedin;

  return (
    <div className="flex flex-col gap-8">
      <div className="w-full flex flex-col items-center relative">
        <div className="w-[157px] h-[157px] relative ">
          {linkedinUrl !== "#" && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0A66C2] p-2 rounded-lg absolute -right-6 -top-6 cursor-pointer hover:bg-[#0e66bd] transition-colors duration-200 z-20"
            >
              <Linkedin />
            </a>
          )}
          <div
            className=" scale-125 inset-0 w-[157px] h-[157px] flex items-center justify-center "
            style={{
              background: `conic-gradient(from 0deg, #EA4335 0deg 90deg, #FFC72C 90deg 180deg, #0F9D58 180deg 270deg, #4285F4 270deg 360deg)`,
            }}
          >
            <Image
              loading="lazy"
              className="w-[150px] h-[150px] aspect-square shadow-lg   z-10"
              src={imageSrc}
              alt={name}
              width={150}
              height={150}
            />
          </div>
        </div>
      </div>
      <h1 className={`text-xl ${hubot.className} mx-auto`}>{name}</h1>
    </div>
  );
}
