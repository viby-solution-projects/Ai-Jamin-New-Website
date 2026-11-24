import React from "react";
import {
  HiOutlineReceiptPercent,
  HiOutlineTag,
  HiOutlineSparkles,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import { charges as defaultCharges } from "../app/data";

// 4-point Sparkle Star with dark outline matching our theme design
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

// Dot Matrix Background Pattern Accent
const DotMatrix = ({
  className = "",
  rows = 4,
  cols = 4,
  dotClass = "bg-[#0C1A2E]",
}) => (
  <div
    className={`pointer-events-none select-none grid gap-1.5 ${className}`}
    style={{
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    }}
  >
    {[...Array(rows * cols)].map((_, i) => (
      <span key={i} className={`h-1 w-1 rounded-full ${dotClass}`} />
    ))}
  </div>
);

// Enriched charge items with icon, badge tag, and contextual description
const chargeDetails = [
  {
    value: "0%",
    label: "Brokerage",
    tag: "Save 1-2% Cuts",
    icon: HiOutlineReceiptPercent,
  },
  {
    value: "₹0",
    label: "Listing Fee",
    tag: "Free Unlimited",
    icon: HiOutlineTag,
  },
  {
    value: "₹0",
    label: "Joining Fee",
    tag: "Instant Access",
    icon: HiOutlineSparkles,
  },
  {
    value: "0%",
    label: "Commission",
    tag: "Keep 100%",
    icon: HiOutlineBanknotes,
  },
];

const Zeroharges = ({ charges = defaultCharges } = {}) => {
  return (
    <section
      id="charges"
      className="relative bg-white px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 border-t border-slate-200/60 scroll-mt-20 overflow-hidden"
    >
      {/* Anchor aliases */}
      <span
        id="zero-charges"
        className="absolute -top-20 block h-0 w-0 invisible"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Banner Showcase Card optimized to fit completely inside viewport */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] border-2 border-[#0C1A2E] bg-linear-to-br from-[#F4F8FD] via-[#E8F1FC] to-[#DDEBFA] px-5 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-6 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E] overflow-hidden">
          {/* Internal clipped container for subtle corner dot matrix patterns */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
            {/* Corner Dot Matrices */}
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
            {/* Top: Section Header */}
            <div className="relative text-center">
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0C1A2E] sm:text-3xl lg:text-4xl">
                Everything you earn,{" "}
                <span className="font-serif italic font-normal text-[#1D5CA9]">
                  stays yours
                </span>
              </h2>

              {/* Wireframe-style signature double underline */}
              <div className="mx-auto mt-2 flex flex-col items-center gap-1">
                <div className="h-1 w-20 rounded-full bg-[#1D5CA9]" />
                <div className="h-0.5 w-12 rounded-full bg-[#1D5CA9]/40" />
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="relative mt-4 sm:mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* 4 Focused Metric Cards: Left (6 Cols) */}
              <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 lg:col-span-6">
                {chargeDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-white p-3 sm:p-3.5 lg:p-4 shadow-[4px_4px_0px_#0C1A2E] sm:shadow-[5px_5px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9] select-none cursor-default"
                    >
                      {/* Corner Sparkle on hover */}
                      <Sparkle className="absolute -bottom-2 -right-2 h-5 w-5 sm:h-6 sm:w-6 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                      {/* Top Row: Icon & Tag */}
                      <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[1.5px_1.5px_0px_#0C1A2E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] group-hover:text-white">
                          <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                        </div>
                        <span className="rounded-full border border-[#0C1A2E]/20 bg-[#EBF3FC] px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#1D5CA9]">
                          {item.tag}
                        </span>
                      </div>

                      {/* Bottom Content: Bold Number, Label & Description */}
                      <div className="mt-2">
                        <span className="block text-2xl sm:text-3xl lg:text-3xl font-black tracking-tight text-[#1D5CA9] transition-transform duration-300 group-hover:scale-105">
                          {item.value}
                        </span>
                        <h3 className="mt-0.5 text-sm sm:text-base font-bold text-[#0C1A2E]">
                          {item.label}
                        </h3>
                        <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-gray-600 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Massive 0% Typographic Visual: Right (6 Cols) */}
              <div className="order-1 lg:order-2 flex justify-center items-center lg:col-span-6 relative py-2 sm:py-4 select-none">
                <div className="relative inline-flex items-baseline justify-center group cursor-default">
                  {/* Floating Sparkle star in theme */}
                  <Sparkle className="absolute -top-6 -left-6 sm:-top-8 sm:-left-9 h-10 w-10 sm:h-14 sm:w-14 drop-shadow-xs z-10 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />

                  {/* Colossal "0" */}
                  <span className="font-black text-[#1D5CA9] text-[11rem] sm:text-[14rem] md:text-[16.5rem] lg:text-[19rem] xl:text-[22rem] 2xl:text-[25rem] leading-[0.78] tracking-tighter drop-shadow-[8px_8px_0px_#0C1A2E] sm:drop-shadow-[11px_11px_0px_#0C1A2E] lg:drop-shadow-[16px_16px_0px_#0C1A2E] transition-transform duration-300 group-hover:scale-105">
                    0
                  </span>

                  {/* Smaller "%" beside it */}
                  <span className="font-black text-[#1D5CA9] text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem] 2xl:text-[16rem] leading-[0.78] -ml-3 sm:-ml-5 md:-ml-7 lg:-ml-9 drop-shadow-[6px_6px_0px_#0C1A2E] sm:drop-shadow-[8px_8px_0px_#0C1A2E] lg:drop-shadow-[12px_12px_0px_#0C1A2E] transition-transform duration-300 group-hover:scale-105">
                    %
                  </span>

                  {/* Floating Sparkle star bottom right */}
                  <Sparkle className="absolute -bottom-4 -right-6 sm:-bottom-6 sm:-right-9 h-9 w-9 sm:h-12 sm:w-12 drop-shadow-xs z-10 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Zeroharges;
