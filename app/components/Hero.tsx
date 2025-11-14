"use client";

import React from "react";
import Image from "next/image";
import Carousel from "./Carousel";
import { Space_Mono } from "next/font/google";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Hero = () => {
  return (
    <section className="relative md:grid md:grid-cols-5 gap-4 min-h-screen w-full z-10 px-4">
      {/* carousel section - background on mobile, right column on desktop */}
      <div className="absolute inset-0 md:relative md:col-span-2 md:col-start-4 w-full opacity-30 md:opacity-100 z-0">
        <Carousel />
      </div>

      {/* main section - full height on mobile with higher z-index, left column on desktop */}
      <div className="relative md:col-span-3 md:col-start-1 md:row-start-1 min-h-[90vh] md:h-full flex flex-col justify-between items-center py-8 z-10 pointer-events-none md:pointer-events-auto">
        <h1
          className={`${spaceMono.className} text-3xl opacity-61 text-center pointer-events-none md:pointer-events-auto`}
        >
          7 weeks . 30 startups . 5k Grant
        </h1>
        <div className="flex flex-col items-center justify-center space-y-8">
          <img
            src="/devspace.png"
            alt="Devspace"
            className="w-[80vw] md:w-[40vw] h-auto pointer-events-none md:pointer-events-auto"
          />
          <a
            href="https://luma.com/kpjrppy9"
            className="xl:text-xl md:text-lg text-base bg-white hover:bg-gray-300 transition-colors duration-200 ease-in-out font-semibold text-black w-max px-6 py-4"
          >RSVP for the {" "}
          <span className="font-bold">Demo Day</span>
          </a>
        </div>
        <p
          className={`${spaceMono.className} text-md opacity-61 text-center pointer-events-none md:pointer-events-auto`}
        >
          in partnership with{" "}
          <span className="font-bold">Hamid Shojee Foundation</span> and{" "}
          <span className="font-bold">ASU E+I</span>{" "}
        </p>
      </div>
    </section>
  );
};

export default Hero;
