"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiOutlineCalculator,
  HiOutlineDocumentText,
  HiOutlineMap,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { Sparkle } from "./Decorative";
import { FadeIn, Floating, StaggerContainer, StaggerItem } from "./Motion";

const TOOLS_DATA = [
  {
    icon: HiOutlineDocumentText,
    title: "AnyRoR 7/12 & 8A",
    description:
      "Official rural & urban Gujarat revenue land records and digital sign verification.",
    actionText: "Open AnyRoR Portal",
    href: "https://anyror.gujarat.gov.in/LandRecordRural.aspx",
  },
  {
    icon: HiOutlineCalculator,
    title: "Jantri Rate Valuation",
    description:
      "Instant government market rate evaluation across all Gujarat talukas & surveys.",
    actionText: "Check Jantri Rates",
    href: "https://www.aijamin.in/jantri-rates",
  },
  {
    icon: HiOutlineMap,
    title: "TP Scheme Maps",
    description:
      "Official Town Planning draft & final scheme layout maps across Surat & Gujarat.",
    actionText: "Explore TP Directory",
    href: "https://www.aijamin.in/tp-maps",
  },
  {
    icon: HiOutlineMapPin,
    title: "DP Scheme Maps",
    description:
      "Development Plan master zoning, road reservations & authority clearance maps.",
    actionText: "Explore DP Directory",
    href: "https://www.aijamin.in/dp-maps",
  },
];

export default function Tools() {
  return (
    <section
      id="tools"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Useful Government Land Resources, All in One Place
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            Finding the right government land service can be confusing when
            information is spread across different websites. AI Jamin brings
            together useful official government links related to land records,
            land information and property-related services in Gujarat. Our goal
            is to help users find the right resources more easily and understand
            where to go next.
          </p>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.08}
          delayChildren={0.12}
          className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
        >
          {TOOLS_DATA.map((tool) => {
            const Icon = tool.icon;
            return (
              <StaggerItem key={tool.title}>
                <motion.a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.22, ease: "easeOut" },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex flex-col justify-between h-full rounded-[20px] sm:rounded-[28px] border-2 border-[#0C1A2E] bg-white p-3.5 sm:p-7 shadow-[4px_4px_0px_#0C1A2E] sm:shadow-[8px_8px_0px_#0C1A2E] hover:shadow-[7px_7px_0px_#1D5CA9] sm:hover:shadow-[11px_11px_0px_#1D5CA9] transition-shadow duration-300 ease-out cursor-pointer select-none text-[#0C1A2E]"
                >
                  <Floating
                    distance={4}
                    duration={3.2}
                    className="absolute -bottom-1.5 -right-1.5 sm:-bottom-2.5 sm:-right-2.5 z-20 pointer-events-none"
                  >
                    <Sparkle className="h-5 w-5 sm:h-7 sm:w-7 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  </Floating>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: -4 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-colors duration-300 sm:group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]"
                      >
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#1D5CA9] transition-colors duration-300 sm:group-hover:text-white" />
                      </motion.div>
                    </div>

                    <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                      {tool.title}
                    </h3>

                    <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed font-normal">
                      {tool.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-4 sm:mt-6 pt-3 sm:pt-4 border-t-2 border-[#0C1A2E]/10 flex items-center justify-between gap-1">
                    <span className="text-[10px] sm:text-xs font-bold text-[#1D5CA9] group-hover:text-[#154784] transition-colors truncate">
                      {tool.actionText}
                    </span>
                    <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full border border-[#0C1A2E] bg-[#1D5CA9] text-white transition-all duration-300 group-hover:bg-[#154784] group-hover:translate-x-0.5 shadow-[1.5px_1.5px_0px_#0C1A2E] sm:shadow-[2px_2px_0px_#0C1A2E]">
                      <HiArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </div>
                  </div>
                </motion.a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
