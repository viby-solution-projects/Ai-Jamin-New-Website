import React from "react";
import {
  HiArrowRight,
  HiOutlineCalculator,
  HiOutlineDocumentText,
  HiOutlineMap,
  HiOutlineMapPin,
} from "react-icons/hi2";

const tools = [
  {
    icon: HiOutlineDocumentText,
    badge: "Govt. of Gujarat",
    title: "AnyRoR 7/12 & 8A",
    actionText: "Open AnyRoR Portal",
    href: "https://anyror.gujarat.gov.in/LandRecordRural.aspx",
    target: "_blank",
  },
  {
    icon: HiOutlineCalculator,
    badge: "Garvi Gujarat",
    title: "Jantri Rate Valuation",
    actionText: "Check Jantri Rates",
    href: "https://www.aijamin.in/jantri-rates",
    target: "_blank",
  },
  {
    icon: HiOutlineMap,
    badge: "SMC & SUDA",
    title: "TP Scheme Maps",

    actionText: "Explore TP Directory",
    href: "https://www.aijamin.in/tp-maps",
    target: "_blank",
  },
  {
    icon: HiOutlineMapPin,
    badge: "Urban Planning",
    title: "DP Scheme Maps",
    actionText: "Explore DP Directory",
    href: "https://www.aijamin.in/dp-maps",
    target: "_blank",
  },
];

const Tools = () => {
  return (
    <section
      id="tools"
      className="relative bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Gujarat Land Records &amp; Tools
          </h2>

          {/* Wireframe-style accent underline */}
          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>
        </div>

        {/* 4 Official Portals & Services Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.title}
                href={tool.href}
                target={tool.target || "_blank"}
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.05] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1D5CA9]/40 hover:shadow-xl hover:shadow-[#1D5CA9]/10"
              >
                {/* Subtle hover gradient lighting */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/60 via-blue-50/20 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#1D5CA9]/10 blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl bg-[#1D5CA9]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1D5CA9] shadow-xs">
                      <Icon className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <span className="inline-flex items-center rounded-full bg-[#1D5CA9]/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                      {tool.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-gray-900 transition-colors duration-200 group-hover:text-primary">
                    {tool.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                {/* Bottom Action Footer */}
                <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-primary group-hover:text-[#154784] transition-colors">
                    {tool.actionText}
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D5CA9]/10 text-primary transition-all duration-300 group-hover:bg-[#1D5CA9] group-hover:text-white group-hover:translate-x-1 shadow-2xs">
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
