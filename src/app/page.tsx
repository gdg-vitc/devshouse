import dynamic from "next/dynamic";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/hero/Hero";
import Community from "@/components/Community";

// Lazy load below-fold components for code splitting
const AboutUsAnimation = dynamic(() => import("@/components/AboutUs"), {
  loading: () => <div className="min-h-screen" />,
});
const About = dynamic(() => import("@/components/About"), {
  loading: () => <div className="min-h-[200px]" />,
});
const Tracks = dynamic(() => import("@/components/tracks/tracks"), {
  loading: () => <div className="min-h-[300px]" />,
});
const Prizes = dynamic(() => import("@/components/prizes/PrizesComponent"), {
  loading: () => <div className="min-h-[400px]" />,
});
const Timeline = dynamic(() => import("@/components/Timeline"), {
  loading: () => <div className="min-h-[300px]" />,
});
const Org = dynamic(() => import("@/components/organizers/Org"), {
  loading: () => <div className="min-h-[300px]" />,
});
const Sponsors = dynamic(() => import("@/components/sponsors/Sponsors"), {
  loading: () => <div className="min-h-[400px]" />,
});
const Speakers = dynamic(() => import("@/components/Speakers"), {
  loading: () => <div className="min-h-[200px]" />,
});
const Glimpses = dynamic(() => import("@/components/Glimpses"), {
  loading: () => <div className="min-h-[300px]" />,
});
const FAQ = dynamic(() => import("@/components/FAQ"), {
  loading: () => <div className="min-h-[200px]" />,
});
const HostInvitation = dynamic(() => import("@/components/HostInvitation"), {
  loading: () => <div className="min-h-[200px]" />,
});
const ContactUs = dynamic(() => import("@/components/Contact"), {
  loading: () => <div className="min-h-[300px]" />,
});
const Footer = dynamic(() => import("@/components/footer"), {
  loading: () => <div className="min-h-[200px]" />,
});

export default function Home() {
  return (
    <>
      {/* <a
        id="mlh-trust-badge"
        style={{
          display: "block",
          maxWidth: "100px",
          minWidth: "60px",
          position: "fixed",
          right: "50px",
          top: 0,
          width: "10%",
          zIndex: 10000,
        }}
        href="https://mlh.io/apac?utm_source=apac-hackathon&utm_medium=TrustBadge&utm_campaign=2025-season&utm_content=gray"
        target="_blank"
        rel="noopener noreferrer"
        data-lenis-prevent
      >
        <Image
          src="https://s3.amazonaws.com/logged-assets/trust-badge/2025/mlh-trust-badge-2025-white.svg"
          alt="Major League Hacking 2025 Hackathon Season"
          width={100}
          height={100}
          style={{ width: "100%", height: "auto" }}
          priority
        />
      </a> */}
      <Navbar />
      <Hero />
      <AboutUsAnimation />
      <About />
      <Tracks />
      <Prizes />
      {/*<Timeline />*/}
      <Org />
      <Sponsors />
      {/*<Speakers />*/}
      <Community />
      <Glimpses />
      <FAQ />
      <HostInvitation />
      <ContactUs />
      <Footer />
    </>
  );
}
// making a change
