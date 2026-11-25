"use client";

import React from "react";
import Image from "next/image";
import AppDownloadButtons from "./AppDownloadButtons";
import { useGetApp } from "../context/GetAppContext";

export default function Hero() {
  const { openGetApp } = useGetApp();

  return (
    <section
      id="hero"
      className="relative bg-[#FDFDFD] h-[100dvh] max-h-[100dvh] w-full overflow-hidden flex flex-col justify-center lg:justify-between pt-16 sm:pt-20 lg:pt-24 pb-6 lg:pb-0"
    >
      {/* Background Landscape Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <Image
          src="/hero.jpg"
          alt="Gujarat Farmland & Rolling Hills"
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover object-bottom"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 20%, rgba(0,0,0,0.25) 38%, rgba(0,0,0,0.7) 55%, black 75%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 20%, rgba(0,0,0,0.25) 38%, rgba(0,0,0,0.7) 55%, black 75%)",
          }}
        />

        {/* Ambient Top Gradient Fade */}
        <div className="absolute inset-x-0 top-0 h-[62%] sm:h-[68%] bg-gradient-to-b from-[#FDFDFD] from-25% via-[#FDFDFD]/85 via-55% to-transparent pointer-events-none" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto my-auto lg:my-0 flex w-full max-w-4xl shrink-0 flex-col items-center text-center px-4 sm:px-6 lg:pt-8">
        <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-[#0C1A2E] leading-[1.12]">
          Land in Gujarat, <br />
          <span className="text-[#1D5CA9]">checked before you visit.</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-normal leading-relaxed max-w-xl mx-auto">
          Direct zero-brokerage land marketplace. Search verified agricultural
          &amp; NA plots with official AnyRoR 7/12 records and clear revenue
          titles.
        </p>

        <div className="mt-6 sm:mt-7 flex items-center justify-center">
          <AppDownloadButtons
            variant="dark"
            className="justify-center scale-95 sm:scale-100"
            onStoreClick={(platform) => openGetApp(platform)}
          />
        </div>
      </div>

      <div className="hidden lg:block flex-1 pointer-events-none" />
    </section>
  );
}
