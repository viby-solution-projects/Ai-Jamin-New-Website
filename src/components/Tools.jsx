import React from "react";
import {
  HiArrowRight,
  HiOutlineCalculator,
  HiOutlineDocumentText,
  HiOutlineMap,
  HiOutlineMapPin,
} from "react-icons/hi2";

// 4-point Sparkle Star with dark outline matching Review Card 3 design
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

const tools = [
  {
    icon: HiOutlineDocumentText,
    title: "AnyRoR 7/12 & 8A",
    description:
      "Official rural & urban Gujarat revenue land records and digital sign verification.",
    actionText: "Open AnyRoR Portal",
    href: "https://anyror.gujarat.gov.in/LandRecordRural.aspx",
    target: "_blank",
  },
  {
    icon: HiOutlineCalculator,
    title: "Jantri Rate Valuation",
    description:
      "Instant government market rate evaluation across all Gujarat talukas & surveys.",
    actionText: "Check Jantri Rates",
    href: "https://www.aijamin.in/jantri-rates",
    target: "_blank",
  },
  {
    icon: HiOutlineMap,
    title: "TP Scheme Maps",
    description:
      "Official Town Planning draft & final scheme layout maps across Surat & Gujarat.",
    actionText: "Explore TP Directory",
    href: "https://www.aijamin.in/tp-maps",
    target: "_blank",
  },
  {
    icon: HiOutlineMapPin,
    title: "DP Scheme Maps",
    description:
      "Development Plan master zoning, road reservations & authority clearance maps.",
    actionText: "Explore DP Directory",
    href: "https://www.aijamin.in/dp-maps",
    target: "_blank",
  },
];

const Tools = () => {
  return (
    <section
      id="tools"
      className="relative bg-slate-50/70 px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 border-t border-slate-200/60 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Gujarat Land Records &amp; Tools
          </h2>

          {/* Wireframe-style accent underline */}
          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            Direct 1-click access to official Gujarat government land
            verification portals.
          </p>
        </div>

        {/* 4 Official Portals & Services Cards with Review Card 3 Neo-Brutalist Shadow Styling */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.title}
                href={tool.href}
                target={tool.target || "_blank"}
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border-2 border-[#0C1A2E] bg-white p-6 sm:p-7 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[8px_8px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[10px_10px_0px_#1D5CA9] hover:z-20 cursor-pointer select-none text-[#0C1A2E]"
              >
                {/* 4-point Sparkle Accent matching Review Card 3 */}
                <Sparkle className="absolute -bottom-2.5 -right-2.5 h-7 w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                <div className="relative z-10">
                  {/* Top Row: Icon Container */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                      <Icon className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                    {tool.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {tool.description}
                  </p>
                </div>

                {/* Bottom Action Footer with Clean Border Divider */}
                <div className="relative z-10 mt-6 pt-4 border-t-2 border-[#0C1A2E]/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D5CA9] group-hover:text-[#154784] transition-colors">
                    {tool.actionText}
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0C1A2E] bg-[#1D5CA9] text-white transition-all duration-300 group-hover:bg-[#154784] group-hover:translate-x-1 shadow-[2px_2px_0px_#0C1A2E]">
                    <HiArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Tools;
