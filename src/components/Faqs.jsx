"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPlus } from "react-icons/hi2";
import { faqs } from "@/app/data";
import { Sparkle } from "./Decorative";
import { FadeIn, StaggerContainer, StaggerItem, Floating } from "./Motion";

export default function Faqs() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="faq"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20"
    >
      <span id="faqs" className="absolute -top-20 block h-0 w-0 invisible" />
      <div className="mx-auto max-w-4xl">
        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            Quick answers to common questions about buying, selling, and
            verifying land across Gujarat.
          </p>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.06}
          delayChildren={0.1}
          className="mt-12 flex flex-col gap-4"
        >
          {faqs.map(([question, answer], index) => {
            const isOpen = openFaq === index;
            return (
              <StaggerItem key={question}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className={`group relative flex flex-col justify-between rounded-[20px] sm:rounded-[24px] border-2 border-[#0C1A2E] bg-white transition-shadow duration-300 select-none ${
                    isOpen
                      ? "shadow-[6px_6px_0px_#1D5CA9] sm:shadow-[8px_8px_0px_#1D5CA9] z-10"
                      : "shadow-[5px_5px_0px_#0C1A2E] sm:shadow-[6px_6px_0px_#0C1A2E] hover:shadow-[7px_7px_0px_#1D5CA9]"
                  }`}
                >
                  <Floating
                    distance={3}
                    duration={3.5}
                    delay={index * 0.2}
                    className="absolute -bottom-2 -right-2 sm:-bottom-2.5 sm:-right-2.5 z-20 pointer-events-none"
                  >
                    <Sparkle className="h-6 w-6 sm:h-7 sm:w-7 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  </Floating>

                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-5 text-left transition-colors sm:p-6 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-[#0C1A2E] sm:text-lg pr-4 group-hover:text-[#1D5CA9] transition-colors">
                      {question}
                    </span>
                    <motion.div
                      animate={{
                        rotate: isOpen ? 45 : 0,
                        scale: isOpen ? 1.05 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 24,
                      }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0C1A2E] transition-colors shadow-[2px_2px_0px_#0C1A2E] ${
                        isOpen
                          ? "bg-[#1D5CA9] text-white"
                          : "bg-[#EBF3FC] text-[#1D5CA9] sm:group-hover:bg-[#1D5CA9] sm:group-hover:text-white"
                      }`}
                    >
                      <HiPlus className="h-4 w-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden rounded-b-[18px] sm:rounded-b-[22px]"
                      >
                        <div className="border-t-2 border-[#0C1A2E]/10 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-gray-700 font-normal">
                          {answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
