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
      className="relative bg-[#FDFDFD] h-[100svh] sm:h-[100dvh] max-h-[100svh] sm:max-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-16 sm:pt-20 lg:pt-24 pb-0"
    >
      {/* Background Landscape Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-none select-none"
      >
        <Image
          src="/hero1.jpg"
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
      </motion.div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl shrink-0 flex-col items-center text-center px-4 sm:px-6 pt-[170px] lg:pt-8">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-[#0C1A2E] leading-[1.12]"
        >
          Land in Gujarat, <br />
          <span className="text-[#1D5CA9]">checked before you visit.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-normal leading-relaxed max-w-xl mx-auto"
        >
          Direct zero-brokerage land marketplace. Search verified agricultural
          &amp; NA plots with official AnyRoR 7/12 records and clear revenue
          titles.
        </motion.p>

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

      <div className="flex-1 pointer-events-none" />
    </section>
  );
}
