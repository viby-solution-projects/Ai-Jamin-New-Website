"use client";

import React, { useState } from "react";
import { HiPlus } from "react-icons/hi2";
import { faqs } from "@/app/data";
import Faq3DModel from "./Faq3DModel";

// 4-point Sparkle Star matching the neo-brutalist theme
const Sparkle = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="#FFFFFF"
    stroke="#0C1A2E"
    strokeWidth="1.8"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
  </svg>
);

const Faqs = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="faq"
      className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & 3D Interactive Model */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C1A2E] bg-[#EBF3FC] px-3.5 py-1 text-xs font-bold text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] w-fit">
              Got Questions?
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
              FAQS
            </h2>

            {/* Left-aligned wireframe accent underline */}
            <div className="mt-2.5 flex flex-col items-start gap-1">
              <div className="h-1 w-20 rounded-full bg-[#1D5CA9]" />
              <div className="h-0.5 w-12 rounded-full bg-[#1D5CA9]/40" />
            </div>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600 max-w-sm">
              Quick answers to common questions about buying, selling, and
              verifying land across Gujarat.
            </p>

            {/* 3D Interactive Miniature Land Ecosystem */}
            <Faq3DModel />
          </div>

          {/* Right Column: Accordion Questions with Review Card 3 Neo-Brutalist Shadow Styling */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={question}
                  className={`group relative flex flex-col justify-between rounded-[20px] sm:rounded-[24px] border-2 border-[#0C1A2E] bg-white transition-all duration-300 ease-out select-none ${
                    isOpen
                      ? "shadow-[6px_6px_0px_#1D5CA9] sm:shadow-[8px_8px_0px_#1D5CA9] -translate-y-1 z-10"
                      : "shadow-[5px_5px_0px_#0C1A2E] sm:shadow-[6px_6px_0px_#0C1A2E] hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9]"
                  }`}
                >
                  {/* 4-point Sparkle Accent matching Review Card 3 */}
                  <Sparkle className="absolute -bottom-2.5 -right-2.5 h-6 w-6 sm:h-7 sm:w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-5 text-left transition-colors sm:p-6 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-[#0C1A2E] sm:text-lg pr-4 group-hover:text-[#1D5CA9] transition-colors">
                      {question}
                    </span>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0C1A2E] transition-all duration-300 shadow-[2px_2px_0px_#0C1A2E] ${
                        isOpen
                          ? "bg-[#1D5CA9] text-white rotate-45 scale-105"
                          : "bg-[#EBF3FC] text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white"
                      }`}
                    >
                      <HiPlus className="h-4 w-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t-2 border-[#0C1A2E]/10 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-gray-700 font-normal animate-hero-fade">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
