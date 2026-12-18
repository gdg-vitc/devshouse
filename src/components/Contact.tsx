"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { Facebook, Instagram, Linkedin, X } from 'lucide-react';
import { Hubot_Sans } from "next/font/google";
import { useRef, useState } from "react";
import { toast } from "sonner";
import Image from "next/image";
import EchoText from './ui/EchoText';

const hubot = Hubot_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Contact() {

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const TO_EMAIL = "devshouse.tech@gmail.com";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      // Check for success message from the API
      const result = await response.json();
      if (result.success) {
        toast.success(`Message sent to ${TO_EMAIL}`);
        // Reset form fields after successful submission
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(result.error || "Failed to send message");
      }

    } catch (error) {
      console.error(error);
      // Display a more user-friendly error message
      toast.error("Failed to send message. Please check the console for details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Common styling for input fields to match the image: full white border, rounded corners, black background
  const inputStyle = `bg-black p-3 w-full text-white placeholder-white placeholder-opacity-80 ${hubot.className} focus:outline-none  border-b-2 border-solid border-white  text-xl`;

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["330%", "-75%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["-330%", "75%"]);

  return (
    <section id="contact" ref={containerRef} className="relative section-spacing">
      <div
        id="faq"
        className="relative flex flex-col w-full items-center justify-evenly text-white font-spaceGrotesk mt-4 md:mt-8 z-10"
      >
        {/* Mobile/tablet static heading */}
        <div className="block lg:hidden py-20">
          <div className="flex items-center justify-center overflow-hidden gap-2">
            <Image
              src="/contact.svg"
              alt="Contact"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
            />

            <h1 className="text-6xl font-bold font-[Hubot Sans] text-white text-center">
              Contact Us
            </h1>

            <Image
              src="/contact.svg"
              alt="Contact"
              width={64}
              height={64}
              className="w-16 h-auto"
              loading="lazy"
            />
          </div>
        </div>

        {/* Desktop scroll animation */}
        <div className="hidden lg:block relative min-h-[300vh]">
          <div className="sticky top-0 h-screen flex items-center justify-center ">

            <motion.div
              style={{ x: leftX }}
              className="z-20 w-24 h-auto md:w-32"
            >
              <Image
                src="/contact.svg"
                alt="Blob"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>

            <EchoText
              text="Contact Us"
              scrollYProgress={scrollYProgress}
              className="text-6xl md:text-[192px] font-[Hubot Sans]"
            />

            <motion.div
              style={{ x: rightX }}
              className="z-20 w-24 h-auto md:w-32"
            >
              <Image
                src="/contact.svg"
                alt="Blob"
                width={128}
                height={128}
                className="w-24 h-auto md:w-32"
                loading="lazy"
                sizes="(max-width: 768px) 96px, 128px"
              />
            </motion.div>
          </div>
        </div>
        <div className="relative w-10/12 md:max-w-[60%] mx-auto bg-black text-white p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 mb-16">
            <div className="">
              <h4
                className="text-white text-4xl font-semibold leading-tight"
                style={hubot.style}
              >
                Have A Question?
                <br />
                Get In Touch!
              </h4>
            </div>
            <div className="">
              <form onSubmit={handleSubmit} className="text-white space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <input
                    className={inputStyle}
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    className={inputStyle}
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  className={inputStyle}
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <textarea
                  className={`${inputStyle} resize-none min-h-[100px]`}
                  name="message"
                  placeholder="Message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                <div className="text-left">
                  <button
                    style={hubot.style}
                    type="submit"
                    className="bg-white text-black text-xl font-semibold w-full py-2 hover:bg-neutral-700 transition-colors disabled:opacity-50"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Submit"}
                  </button>
                </div>

              </form>
            </div>

          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 pt-8 items-start">
            <div className="flex flex-col mb-8 md:mb-0">
              <a
                href="mailto:devshouse.tech@gmail.com"
                className="text-white md:text-3xl font-semibold mb-1"
                style={hubot.style}
              >
                devshouse.tech@gmail.com
              </a>
              <p
                className="text-white md:text-xl font-medium mb-4"
                style={hubot.style}
              >
                VIT Chennai
              </p>
              <div className="flex flex-col md:flex-row md:items-center space-x-3">
                <p
                  className="text-white md:text-lg font-normal tracking-tight"
                  style={hubot.style}
                >
                  Follow for updates
                </p>
                <div className="flex space-x-3 text-white text-xl" style={hubot.style}>
                  <a href="https://www.linkedin.com/company/devshouse/" aria-label="LinkedIn" className="hover:opacity-75"><Linkedin /></a>
                  <a href="https://www.instagram.com/devshouse.in" aria-label="Instagram" className="hover:opacity-75"><Instagram /></a>
                  <a href="https://x.com/devshouse_In" aria-label="X (Twitter)" className="hover:opacity-75"><X /></a>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end lg:justify-end">
              <a
                href="tel:+918606655943"
                className="text-white md:text-3xl font-semibold"
                style={hubot.style}
              >
                +91 8606655943
              </a>
              <a
                href="tel:+917721003351"
                className="text-white md:text-3xl font-semibold"
                style={hubot.style}
              >
                +91 7721003351
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}