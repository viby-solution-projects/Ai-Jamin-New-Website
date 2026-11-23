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
      className="relative bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12 scroll-mt-20 overflow-hidden"
    >
      {/* Anchor aliases */}
      <span
        id="zero-charges"
        className="absolute -top-20 block h-0 w-0 invisible"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Banner Showcase Card with reduced compact height */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] border-2 border-[#0C1A2E] bg-linear-to-br from-[#F4F8FD] via-[#E8F1FC] to-[#DDEBFA] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-8 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E] overflow-hidden">
          {/* Internal clipped container for decorative aura circles & dot matrix patterns */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 h-[450px] w-[450px] sm:h-[550px] sm:w-[550px] rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] rounded-full bg-white/45 border border-white/60" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 h-[200px] w-[200px] sm:h-[260px] sm:w-[260px] rounded-full bg-white/65" />
            <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-white/40 blur-2xl" />

            {/* Corner Dot Matrices */}
            <DotMatrix
              rows={3}
              cols={4}
              className="absolute top-5 left-6 opacity-25 hidden sm:grid"
            />
            <DotMatrix
              rows={3}
              cols={4}
              className="absolute bottom-5 right-6 opacity-20 hidden sm:grid"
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

              <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm font-medium text-gray-700 leading-relaxed">
                Gujarat&apos;s true zero-brokerage land marketplace. No agent
                cuts, no listing fees, and no hidden surprises.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="relative mt-6 sm:mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* 4 Focused Metric Cards: Left (7 Cols) */}
              <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
                {chargeDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl border-2 border-[#0C1A2E] bg-white p-3.5 sm:p-4.5 shadow-[4px_4px_0px_#0C1A2E] sm:shadow-[5px_5px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9] select-none cursor-default"
                    >
                      {/* Corner Sparkle on hover */}
                      <Sparkle className="absolute -bottom-2 -right-2 h-5 w-5 sm:h-6 sm:w-6 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                      {/* Top Row: Icon & Tag */}
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[1.5px_1.5px_0px_#0C1A2E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] group-hover:text-white">
                          <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                        </div>
                        <span className="rounded-full border border-[#0C1A2E]/20 bg-[#EBF3FC] px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#1D5CA9]">
                          {item.tag}
                        </span>
                      </div>

                      {/* Bottom Content: Bold Number, Label & Description */}
                      <div className="mt-2.5">
                        <span className="block text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#1D5CA9] transition-transform duration-300 group-hover:scale-105">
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

              {/* 3D Graphic: Right (5 Cols) - NO BORDER, clean floating image */}
              <div className="order-1 lg:order-2 flex justify-center items-center lg:col-span-5 relative py-2">
                <div className="pointer-events-none absolute h-48 w-48 sm:h-60 sm:w-60 lg:h-72 lg:w-72 rounded-full bg-[#1D5CA9]/15 blur-3xl" />
                <img
                  src="/zerobg.png"
                  alt="0% charges guarantee"
                  className="relative max-h-52 sm:max-h-64 lg:max-h-72 xl:max-h-80 w-auto object-contain drop-shadow-[0_20px_35px_rgba(12,26,46,0.3)] transition-all duration-500 hover:scale-105 select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Zeroharges;
