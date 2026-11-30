"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AppDownloadButtons from "./AppDownloadButtons";
import { useGetApp } from "../context/GetAppContext";

export default function Hero() {
  const { openGetApp } = useGetApp();

  return (
    <section
      id="hero"
      className="relative bg-[#FDFDFD] min-h-[100svh] sm:min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-8 sm:pt-14 lg:pt-16 pb-6 sm:pb-10"
    >
      {/* Background Landscape Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-none select-none"
      >
        {/* Mobile View Background Image (moblie-size.png) */}
        <div className="block sm:hidden absolute inset-0 w-full h-full">
          <Image
            src="/moblie-size.png"
            alt="Gujarat Farmland & Sunrise Mobile"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-bottom"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 15%, rgba(0,0,0,0.3) 35%, rgba(0,0,0,0.8) 55%, black 75%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 15%, rgba(0,0,0,0.3) 35%, rgba(0,0,0,0.8) 55%, black 75%)",
            }}
          />
        </div>

        {/* Desktop View Background Image (2.png) */}
        <div className="hidden sm:block absolute inset-0 w-full h-full">
          <Image
            src="/2.png"
            alt="Gujarat Farmland & Sunrise"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-bottom"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 15%, rgba(0,0,0,0.3) 35%, rgba(0,0,0,0.8) 55%, black 75%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 15%, rgba(0,0,0,0.3) 35%, rgba(0,0,0,0.8) 55%, black 75%)",
            }}
          />
        </div>

        {/* Ambient Top Gradient Fade */}
        <div className="absolute inset-x-0 top-0 h-[65%] sm:h-[70%] bg-gradient-to-b from-[#FDFDFD] from-20% via-[#FDFDFD]/85 via-50% to-transparent pointer-events-none" />
      </motion.div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto my-auto -translate-y-16 sm:-translate-y-4 flex w-full max-w-4xl flex-col items-center text-center px-4 sm:px-6 pt-0">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-[1.65rem] xs:text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-[#0C1A2E] leading-[1.2] sm:leading-[1.12]"
        >
          <span className="block">Find the Right Land.</span>
          <span className="block text-[#1D5CA9] mt-1 sm:mt-0">
            Buy or Sell with AI Jamin.
          </span>
        </motion.h1>

        {/* Download Buttons - Original UI */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-7 flex items-center justify-center"
        >
          <AppDownloadButtons
            variant="dark"
            className="justify-center scale-95 sm:scale-100"
            onStoreClick={(platform) => openGetApp(platform)}
          />
        </motion.div>
      </div>

      {/* Bottom spacer to preserve visual balance with bottom image */}
      <div className="h-4 sm:h-8 lg:h-12 w-full pointer-events-none" />
    </section>
  );
}
