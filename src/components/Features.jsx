import React from "react";
import {
  HiOutlineMap,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineBuildingLibrary,
  HiOutlineReceiptPercent,
  HiOutlineDevicePhoneMobile,
} from "react-icons/hi2";

const features = [
  {
    icon: HiOutlineMap,
    title: "DP / TP Maps",
    description: "Official Development Plan & Town Planning schemes.",
  },
  {
    icon: HiOutlineShoppingBag,
    title: "Buy Land",
    description: "Verified agricultural & non-agricultural parcels.",
  },
  {
    icon: HiOutlineTag,
    title: "Sell Land",
    description: "List properties directly to genuine buyers.",
  },
  {
    icon: HiOutlineBuildingLibrary,
    title: "Government Links",
    description: "Direct access to AnyRoR, Garvi & official land portals.",
  },
  {
    icon: HiOutlineReceiptPercent,
    title: "0% Charges",
    description: "Zero brokerage, zero commission & no hidden fees.",
  },
  {
    icon: HiOutlineDevicePhoneMobile,
    title: "Mobile Platform",
    description: "Seamless access on all smartphone and tablet devices.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="relative bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60 scroll-mt-16"
    >
      {/* Anchor for #verify navigation */}
      <span id="verify" className="absolute -top-16 block h-0 w-0 invisible" />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Features
          </h2>

          {/* Wireframe-style accent underline */}
          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>
        </div>

        {/* 6 Features Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.05] p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1D5CA9]/40 hover:shadow-xl hover:shadow-[#1D5CA9]/10"
              >
                {/* Subtle background glow on hover */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/60 via-blue-50/20 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#1D5CA9]/10 blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl bg-[#1D5CA9]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1D5CA9] shadow-xs">
                    <Icon className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-gray-900 transition-colors duration-200 group-hover:text-primary">
                    {feature.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
