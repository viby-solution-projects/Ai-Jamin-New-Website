"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HiOutlineReceiptPercent,
  HiOutlineTag,
  HiOutlineSparkles,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import { charges as defaultCharges } from "../app/data";
import { Sparkle, DotMatrix } from "./Decorative";
import { FadeIn, Floating, StaggerContainer, StaggerItem } from "./Motion";

const ICONS = [
  HiOutlineReceiptPercent,
  HiOutlineTag,
  HiOutlineSparkles,
  HiOutlineBanknotes,
];

export default function Zeroharges({ charges = defaultCharges } = {}) {
  const chargeItems = charges.map((charge, idx) => ({
    ...charge,
    icon: ICONS[idx % ICONS.length],
  }));

  return (
    <section
      id="charges"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20 overflow-hidden"
    >
      <span
        id="zero-charges"
        className="absolute -top-20 block h-0 w-0 invisible"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-4xl sm:rounded-[2.5rem] border-2 border-[#0C1A2E] bg-linear-to-br from-[#F4F8FD] via-[#E8F1FC] to-[#DDEBFA] px-5 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-6 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E] overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-4xl sm:rounded-[2.5rem]">
            <DotMatrix
              rows={3}
              cols={4}
              className="absolute top-4 left-6 opacity-25 hidden sm:grid"
            />
            <DotMatrix
              rows={3}
              cols={4}
              className="absolute bottom-4 right-6 opacity-20 hidden sm:grid"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <FadeIn direction="up" className="relative text-center">
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0C1A2E] sm:text-3xl lg:text-4xl">
                Everything you earn,{" "}
                <span className="font-serif italic font-normal text-[#1D5CA9]">
                  stays yours
                </span>
              </h2>

              <div className="mx-auto mt-2 flex flex-col items-center gap-1">
                <div className="h-1 w-20 rounded-full bg-[#1D5CA9]" />
                <div className="h-0.5 w-12 rounded-full bg-[#1D5CA9]/40" />
              </div>
            </FadeIn>

            <div className="relative mt-4 sm:mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Metric Cards */}
              <StaggerContainer
                staggerDelay={0.08}
                delayChildren={0.15}
                className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 lg:col-span-6"
              >
                {chargeItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={item.label}>
                      <motion.div
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                        className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-white p-3 sm:p-3.5 lg:p-4 shadow-[4px_4px_0px_#0C1A2E] sm:shadow-[5px_5px_0px_#0C1A2E] hover:shadow-[7px_7px_0px_#1D5CA9] transition-shadow select-none cursor-default"
                      >
                        <Floating
                          distance={4}
                          duration={2.8}
                          className="absolute -bottom-2 -right-2 z-20 pointer-events-none"
                        >
                          <Sparkle className="h-5 w-5 sm:h-6 sm:w-6 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                        </Floating>

                        <div className="flex items-center justify-between">
                          <motion.div
                            whileHover={{ rotate: 6, scale: 1.08 }}
                            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[1.5px_1.5px_0px_#0C1A2E] transition-colors duration-300 sm:group-hover:bg-[#1D5CA9] sm:group-hover:text-white"
                          >
                            <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                          </motion.div>
                          {item.tag && (
                            <span className="rounded-full border border-[#0C1A2E]/20 bg-[#EBF3FC] px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#1D5CA9]">
                              {item.tag}
                            </span>
                          )}
                        </div>

                        <div className="mt-2">
                          <span className="block text-2xl sm:text-3xl lg:text-3xl font-black tracking-tight text-[#1D5CA9] transition-transform duration-300 group-hover:translate-x-0.5">
                            {item.value}
                          </span>
                          <h3 className="mt-0.5 text-sm sm:text-base font-bold text-[#0C1A2E]">
                            {item.label}
                          </h3>
                          {item.description && (
                            <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-gray-600 leading-snug">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              {/* 0% Typography Display */}
              <div className="order-1 lg:order-2 flex justify-center items-center lg:col-span-6 relative py-2 sm:py-4 select-none">
                <motion.div
                  initial={{ scale: 0.82, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ type: "spring", damping: 22, stiffness: 280 }}
                  className="relative inline-flex items-baseline justify-center group cursor-default"
                >
                  <Floating
                    distance={8}
                    duration={3.2}
                    className="absolute -top-6 -left-6 sm:-top-8 sm:-left-9 z-10 pointer-events-none"
                  >
                    <Sparkle className="h-10 w-10 sm:h-14 sm:w-14 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
                  </Floating>

                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block font-black text-[#1D5CA9] text-[11rem] sm:text-[14rem] md:text-[16.5rem] lg:text-[19rem] xl:text-[22rem] 2xl:text-[25rem] leading-[0.78] tracking-tighter drop-shadow-[8px_8px_0px_#0C1A2E] sm:drop-shadow-[11px_11px_0px_#0C1A2E] lg:drop-shadow-[16px_16px_0px_#0C1A2E]"
                  >
                    0
                  </motion.span>

                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block font-black text-[#1D5CA9] text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem] 2xl:text-[16rem] leading-[0.78] -ml-3 sm:-ml-5 md:-ml-7 lg:-ml-9 drop-shadow-[6px_6px_0px_#0C1A2E] sm:drop-shadow-[8px_8px_0px_#0C1A2E] lg:drop-shadow-[12px_12px_0px_#0C1A2E]"
                  >
                    %
                  </motion.span>

                  <Floating
                    distance={8}
                    duration={3.6}
                    delay={0.5}
                    className="absolute -bottom-4 -right-6 sm:-bottom-6 sm:-right-9 z-10 pointer-events-none"
                  >
                    <Sparkle className="h-9 w-9 sm:h-12 sm:w-12 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  </Floating>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
