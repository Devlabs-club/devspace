import GradientBlob from "./components/GradientBlob";
import Hero from "./components/Hero";
import { ArrowUpRight } from "@geist-ui/icons";
import Startups from "./components/Startups";

export default function Home() {
  
  return (
    <div className="relative bg-black font-sans flex flex-col overflow-hidden min-h-screen">
      {/* Sticky Gradient Background */}
      <div className="fixed top-0 left-0 w-full h-screen z-0">
        <GradientBlob top="0%" right="0%" scale="1.5" />
        <GradientBlob top="50%" left="0%" scale="1.5" />
      </div>

      {/* Hero Section */}
      <div className="pt-16 md:pt-0 md:pl-24 relative z-10">
        <Hero />

        <div className="md:hidden block  w-full h-1 bg-transparent border-t border-dashed  border-white/50"></div>

      <Startups className="md:hidden" />
      </div>
    </div>
  );
}