"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMap,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineBuildingLibrary,
  HiOutlineReceiptPercent,
  HiOutlineDevicePhoneMobile,
} from "react-icons/hi2";
import { Sparkle } from "./Decorative";
import { FadeIn, Floating, StaggerContainer, StaggerItem } from "./Motion";

const FEATURES_DATA = [
  {
    icon: HiOutlineMap,
    title: "DP / TP Maps",
    description:
      "Official Development Plan & Town Planning schemes with clear survey demarcations.",
  },
  {
    icon: HiOutlineShoppingBag,
    title: "Buy Land",
    description:
      "Strictly verified agricultural & non-agricultural parcels with clear title records.",
  },
  {
    icon: HiOutlineTag,
    title: "Sell Land",
    description:
      "List properties directly to genuine verified buyers with zero middleman interference.",
  },
  {
    icon: HiOutlineBuildingLibrary,
    title: "Government Links",
    description:
      "Direct instant links to AnyRoR, Garvi, e-Dhara & official Gujarat revenue portals.",
  },
  {
    icon: HiOutlineReceiptPercent,
    title: "0% Charges",
    description:
      "Zero brokerage, zero commission & no hidden platform fees on land deals.",
  },
  {
    icon: HiOutlineDevicePhoneMobile,
    title: "Mobile Platform",
    description:
      "Seamless verified land search experience on all smartphone and tablet devices.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20"
    >
      <span id="verify" className="absolute -top-16 block h-0 w-0 invisible" />

      <div className="mx-auto max-w-7xl">
        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Everything You Need for Your Land Journey
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            From discovering land opportunities to accessing useful government
            resources, AI Jamin brings together services designed around the
            needs of land buyers and sellers.
          </p>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.07}
          delayChildren={0.12}
          className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3"
        >
          {FEATURES_DATA.map((feature) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.22, ease: "easeOut" },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex flex-col justify-between h-full rounded-[20px] sm:rounded-[28px] border-2 border-[#0C1A2E] bg-white p-3.5 sm:p-7 shadow-[4px_4px_0px_#0C1A2E] sm:shadow-[8px_8px_0px_#0C1A2E] hover:shadow-[7px_7px_0px_#1D5CA9] sm:hover:shadow-[11px_11px_0px_#1D5CA9] transition-shadow duration-300 ease-out cursor-default select-none text-[#0C1A2E]"
                >
                  <Floating
                    distance={4}
                    duration={3}
                    className="absolute -bottom-1.5 -right-1.5 sm:-bottom-2.5 sm:-right-2.5 z-20 pointer-events-none"
                  >
                    <Sparkle className="h-5 w-5 sm:h-7 sm:w-7 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  </Floating>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 4 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-colors duration-300 sm:group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]"
                      >
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#1D5CA9] transition-colors duration-300 sm:group-hover:text-white" />
                      </motion.div>

                      <h3 className="mt-3 sm:mt-5 text-sm sm:text-xl font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
