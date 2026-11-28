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
      className="relative bg-[#FDFDFD] min-h-[100svh] sm:min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-10"
    >
      {/* Background Landscape Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-none select-none"
      >
        <Image
          src="/hero.png"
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
        <div className="absolute inset-x-0 top-0 h-[65%] sm:h-[70%] bg-gradient-to-b from-[#FDFDFD] from-25% via-[#FDFDFD]/85 via-55% to-transparent pointer-events-none" />
      </motion.div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center text-center px-4 sm:px-6 pt-2 sm:pt-4 lg:pt-6">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
          className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full border border-[#0C1A2E]/15 bg-[#EBF3FC] px-3.5 sm:px-4 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1D5CA9]"
        >
          AGRICULTURAL &amp; NON-AGRICULTURAL LAND
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-[#0C1A2E] leading-[1.18] sm:leading-[1.12]"
        >
          Find the Right Land.{" "}
          <br className="hidden sm:inline" />
          <span className="text-[#1D5CA9]">Buy or Sell with AI Jamin.</span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-normal leading-relaxed max-w-2xl mx-auto"
        >
          AI Jamin is a land-focused platform for people looking to buy or sell
          agricultural and non-agricultural land in Surat and Navsari, Gujarat.
          Discover land opportunities, connect with interested buyers or
          sellers, and explore useful land-related resources. No brokerage. No
          commission. No platform joining or subscription fees.
        </motion.p>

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
