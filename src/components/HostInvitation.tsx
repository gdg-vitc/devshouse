import { Hubot_Sans } from "next/font/google";

const hubot = Hubot_Sans({ subsets: ["latin"], weight: ["400", "700"] });

const HostInvitation = () => {
  return (
    <section className="bg-black text-white p-8 md:p-8 w-full section-spacing">
      <h1 className="text-7xl md:text-8xl lg:text-[7.5rem] font-normal mb-10 md:mb-12 leading-none">
        Host with us?
      </h1>
      <div className="flex flex-col lg:flex-row justify-between items-start w-full">
        <div className="mb-8 lg:mb-0 max-w-3xl">
          <p className="text-xl md:text-2xl font-light mb-1 leading-normal">
            Elevate your brand, be part of the tech revolution!
          </p>
          <p className="text-xl md:text-2xl font-light leading-normal">
            Write to collaborate with us at:{" "}
            <span className="font-normal">devshouse.tech@gmail.com</span>
          </p>
        </div>

        {/* Button Column */}
        <div className="flex-shrink-0 mt-8 lg:mt-0">
          <a
            href="https://forms.gle/GV7RRHHW3TCn5vHn8"
            target="_blank"
            rel="noopener noreferrer"
            className="
              border border-white 
              text-white 
              text-xl md:text-2xl 
              font-normal
              px-10 py-5 md:px-12 md:py-6 
              transition-colors
              w-full lg:w-auto 
              leading-none
              inline-flex items-center justify-center
            "
          >
            Sponsor Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default HostInvitation;
