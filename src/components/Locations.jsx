"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight, HiMapPin, HiArrowUpRight } from "react-icons/hi2";
import { useGetApp } from "../context/GetAppContext";
import { Sparkle } from "./Decorative";
import { FadeIn, Floating, StaggerContainer, StaggerItem } from "./Motion";

const LOCATIONS = [
  {
    city: "Surat",
    region: "South Gujarat, India",
    image: "/surat.webp",
    link: "https://the-world.in/blog/exploring-the-enchanting-charms-of-surat/",
    parcels: "1,240+ Parcels",
    stats: [
      { label: "Avg. CAGR", value: "14.8%" },
      { label: "Clear Title", value: "100% RoR" },
      { label: "Zone Type", value: "R1, R2, Ind." },
    ],
    buttonText: "Explore Surat Properties",
  },
  {
    city: "Navsari",
    region: "South Gujarat, India",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    parcels: "520+ Parcels",
    stats: [
      { label: "Avg. CAGR", value: "11.4%" },
      { label: "Title Check", value: "AnyRoR Done" },
      { label: "Zone Type", value: "NA, Agri, Res." },
    ],
    buttonText: "Explore Navsari Properties",
  },
];

export default function Locations() {
  const { openGetApp } = useGetApp();

  return (
    <section
      id="locations"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Your Next Property.{" "}
            <span className="font-serif italic font-normal text-[#1D5CA9]">
              Closer Than You Think
            </span>
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-3.5 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover land opportunities and explore property options in
            Gujarat&apos;s growing cities. AI Jamin is now serving Surat and
            Navsari.
          </p>
        </FadeIn>

        {/* 2-Column City Cards Grid matching AI Jamin Theme */}
        <StaggerContainer
          staggerDelay={0.12}
          delayChildren={0.15}
          className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto"
        >
          {LOCATIONS.map((loc, idx) => (
            <StaggerItem key={loc.city}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[22px] sm:rounded-[28px] border-2 border-[#0C1A2E] bg-white transition-all duration-300 select-none"
              >
                {/* Floating Corner Sparkle */}
                <Floating
                  distance={3}
                  duration={3.2}
                  delay={idx * 0.25}
                  className="absolute -bottom-2.5 -right-2.5 z-20 pointer-events-none"
                >
                  <Sparkle className="h-6 w-6 sm:h-7 sm:w-7 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                </Floating>

                {/* Photo with Overlay & City Title */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-t-[20px] sm:rounded-t-[26px] border-b-2 border-[#0C1A2E] bg-slate-900 select-none">
                  <Image
                    src={loc.image}
                    alt={`${loc.city} land and property opportunities`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Depth Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Parcels Count Badge (Top Right) */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C1A2E]/80 backdrop-blur-md text-white text-[11px] font-bold border border-white/25">
                      <HiArrowUpRight className="w-3.5 h-3.5 text-white/90" />
                      {loc.parcels}
                    </div>
                  </div>

                  {/* Bottom-left: Region & City Name */}
                  <div className="absolute bottom-4 left-5 sm:left-6 z-10 text-white">
                    <div className="flex items-center gap-1 text-xs sm:text-sm font-medium text-white/90">
                      <HiMapPin className="w-3.5 h-3.5 text-sky-400" />
                      <span>{loc.region}</span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-0.5">
                      {loc.city}
                    </h3>
                  </div>
                </div>

                {/* Bottom Stats & CTA Button in Theme Style */}
                <div className="flex flex-col justify-between p-5 sm:p-6 bg-white rounded-b-[20px] sm:rounded-b-[26px]">
                  {/* 3 Stat Boxes matching theme */}
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {loc.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] p-2.5 sm:p-3 text-center transition-transform duration-200 group-hover:translate-y-[-1px]"
                      >
                        <span className="block text-[10px] sm:text-[11px] font-bold text-[#1D5CA9] uppercase tracking-wider">
                          {stat.label}
                        </span>
                        <span className="block text-sm sm:text-base font-extrabold text-[#0C1A2E] mt-0.5 whitespace-nowrap">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Explore Button matching theme */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={openGetApp}
                      className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-[#1D5CA9] text-white font-extrabold text-sm sm:text-base shadow-[3px_3px_0px_#0C1A2E] sm:shadow-[4px_4px_0px_#0C1A2E] hover:shadow-[5px_5px_0px_#0C1A2E] hover:bg-[#154784] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0px_#0C1A2E] transition-all duration-200 group/btn cursor-pointer"
                    >
                      <span>{loc.buttonText}</span>
                      <HiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
