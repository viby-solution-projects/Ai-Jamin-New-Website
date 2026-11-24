"use client";

import React from "react";
import AppDownloadButtons from "./AppDownloadButtons";
import { useGetApp } from "../context/GetAppContext";

const Hero = () => {
  const { openGetApp } = useGetApp();

  return (
    <section
      id="hero"
      className="relative bg-[#FDFDFD] h-[100dvh] max-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-0"
    >
      {/* Background Landscape Layer with Extended White Gradient Fade */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/hero.jpg"
          alt="Gujarat Farmland & Rolling Hills"
          className="w-full h-full object-cover object-bottom"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 20%, rgba(0,0,0,0.25) 38%, rgba(0,0,0,0.7) 55%, black 75%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 20%, rgba(0,0,0,0.25) 38%, rgba(0,0,0,0.7) 55%, black 75%)",
          }}
        />

        {/* Ambient Top White Scrim extending further down for seamless blend */}
        <div className="absolute inset-x-0 top-0 h-[62%] sm:h-[68%] bg-gradient-to-b from-[#FDFDFD] from-25% via-[#FDFDFD]/85 via-55% to-transparent pointer-events-none" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl shrink-0 flex-col items-center text-center px-4 sm:px-6 pt-4 sm:pt-8">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-[#0C1A2E] leading-[1.12]">
          Land in Gujarat, <br />
          <span className="text-[#1D5CA9]">checked before you visit.</span>
        </h1>

        {/* Subtitle Paragraph */}
        <p className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-normal leading-relaxed max-w-xl">
          Direct zero-brokerage land marketplace. Search verified agricultural &
          NA plots with official AnyRoR 7/12 records and clear revenue titles.
        </p>

        {/* Store Download Buttons */}
        <div className="mt-6 sm:mt-7 flex items-center justify-center">
          <AppDownloadButtons
            variant="dark"
            className="justify-center scale-95 sm:scale-100"
            onStoreClick={(platform) => openGetApp(platform)}
          />
        </div>
      </div>

      {/* Spacer to keep foreground balanced */}
      <div className="flex-1 pointer-events-none" />
    </section>
  );
};

export default Hero;
