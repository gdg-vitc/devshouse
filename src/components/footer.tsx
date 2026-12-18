import React from "react";
import Image from "next/image";
import FooterCircle from "../../public/footerName.svg";
import { Hubot_Sans } from "next/font/google";
import FooterMiddle from "../../public/footerMiddle.svg";
import { Github } from "lucide-react";

// Initialize fonts
const hubot = Hubot_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

interface Link {
  text: string;
  href: string;
  icon?: React.ReactNode;
}

interface LinkGroupProps {
  title: string;
  links: Link[];
  isSocial?: boolean;
}

// Reusable component for the link groups
const LinkGroup = ({ title, links }: LinkGroupProps) => (
  <div className="mb-8 md:mb-0">
    <h3
      className={`text-black text-[32px] leading-[45px] font-bold mb-4 text-start md:text-end ${hubot.className}`}
      style={hubot.style}
    >
      {title}
    </h3>
    <ul className="space-y-1 md:justify-self-end font-medium">
      {links.map((link, index) => (
        <li key={index} className="flex items-center">
          {link.icon && (
            <span className="mr-2 text-black text-2xl">{link.icon}</span>
          )}
            <a
             href={link.href}
             {...(link.href[0] == '#' ? {} : { target: "_blank", rel: "noopener noreferrer" })}
             className={`text-black text-[26px] leading-[36px] font-medium hover:text-gray-700 ${hubot.className}`}
             style={hubot.style}
           >
             {link.text}
           </a>

        </li>
      ))}
    </ul>
  </div>
);

// --- FOOTER COMPONENT ---
export default function Footer() {
  const quicklinks = [
    { text: "About", href: "#about" },
    { text: "Themes", href: "#themes" },
    { text: "Timeline", href: "#timeline" },
    { text: "Team", href: "#team" },
    { text: "Sponsors", href: "#sponsors" },
    { text: "FAQs", href: "#faqs" },
    { text: "Contact Us", href: "#contact" },
  ];

  const joinUsLinks = [
    { text: "Github", href: "https://github.com", icon: <Github /> }, // Using a simple emoji as icon placeholder
    { text: "Discord", href: "https://discord.com", icon: <svg width={25} viewBox="0 -28.5 256 256" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" preserveAspectRatio="xMidYMid" fill="#000000"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M216.856339,16.5966031 C200.285002,8.84328665 182.566144,3.2084988 164.041564,0 C161.766523,4.11318106 159.108624,9.64549908 157.276099,14.0464379 C137.583995,11.0849896 118.072967,11.0849896 98.7430163,14.0464379 C96.9108417,9.64549908 94.1925838,4.11318106 91.8971895,0 C73.3526068,3.2084988 55.6133949,8.86399117 39.0420583,16.6376612 C5.61752293,67.146514 -3.4433191,116.400813 1.08711069,164.955721 C23.2560196,181.510915 44.7403634,191.567697 65.8621325,198.148576 C71.0772151,190.971126 75.7283628,183.341335 79.7352139,175.300261 C72.104019,172.400575 64.7949724,168.822202 57.8887866,164.667963 C59.7209612,163.310589 61.5131304,161.891452 63.2445898,160.431257 C105.36741,180.133187 151.134928,180.133187 192.754523,160.431257 C194.506336,161.891452 196.298154,163.310589 198.110326,164.667963 C191.183787,168.842556 183.854737,172.420929 176.223542,175.320965 C180.230393,183.341335 184.861538,190.991831 190.096624,198.16893 C211.238746,191.588051 232.743023,181.531619 254.911949,164.955721 C260.227747,108.668201 245.831087,59.8662432 216.856339,16.5966031 Z M85.4738752,135.09489 C72.8290281,135.09489 62.4592217,123.290155 62.4592217,108.914901 C62.4592217,94.5396472 72.607595,82.7145587 85.4738752,82.7145587 C98.3405064,82.7145587 108.709962,94.5189427 108.488529,108.914901 C108.508531,123.290155 98.3405064,135.09489 85.4738752,135.09489 Z M170.525237,135.09489 C157.88039,135.09489 147.510584,123.290155 147.510584,108.914901 C147.510584,94.5396472 157.658606,82.7145587 170.525237,82.7145587 C183.391518,82.7145587 193.761324,94.5189427 193.539891,108.914901 C193.539891,123.290155 183.391518,135.09489 170.525237,135.09489 Z" fill="#000000" fillRule="nonzero"> </path> </g> </g></svg> }, // Using a simple emoji as icon placeholder
  ];

  const pastEventsLinks = [
    { text: "Devshouse 26", href: "https://26.devshouse.tech" },
    { text: "DevsHouse 25", href: "https://25.devshouse.tech" },
    { text: "DevsHouse 24", href: "https://24.devshouse.tech" },
  ];

  return (
    // Main footer container with blue borders
    <footer className="relative bg-white border-t-4 border-b-4 border-blue-500 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/5">
        <Image src={FooterMiddle} alt="bg" className="w-full" />
      </div>

      <div className="flex flex-col md:flex-row items-start items-center justify-between px-8 py-10">
        <div className="flex w-1/2 md:w-fit items-center space-x-[-20px] mb-8 md:mb-0">
          <Image src={FooterCircle} alt="style" />
        </div>
        <h1
          className={`text-black text-5xl md:text-[82px] font-semibold leading-tight md:leading-[116px] text-center md:text-right ${hubot.className}`}
          style={hubot.style}
        >
          Google Developer Groups
        </h1>
      </div>
      <div className="relative z-20 mx-auto px-16 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-12 gap-y-12 items-stretch justify-items-start">
          {/* Quicklinks - spans 2 columns on small screens, 1 on larger */}
          <div className="col-span-2 md:col-span-1">
            <LinkGroup
              title="Quicklinks"
              links={quicklinks.map((l) => ({ ...l, icon: null }))}
            />
          </div>

          {/* Spacer column (to push Join Us/Past Events to the right) */}
          <div className="hidden lg:block lg:col-span-3"></div>

          {/* Join Us - aligned to the right, full column width */}
          <div className="col-span-2 md:col-span-1 md:col-start-4 lg:col-start-6">
            <LinkGroup title="Join Us" links={joinUsLinks} isSocial={true} />

            <LinkGroup title="Past Events" links={pastEventsLinks} />
          </div>
        </div>
      </div>
    </footer>
  );
}
