import React from "react";
import {
  HiOutlineMap,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineBuildingLibrary,
  HiOutlineReceiptPercent,
  HiOutlineDevicePhoneMobile,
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

const features = [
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

const Features = () => {
  return (
    <section
      id="features"
      className="relative bg-slate-50/70 px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 border-t border-slate-200/60 scroll-mt-20"
    >
      {/* Anchor for #verify navigation */}
      <span id="verify" className="absolute -top-16 block h-0 w-0 invisible" />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            Features
          </h2>

          {/* Wireframe-style accent underline */}
          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            Built for transparent, secure, and hassle-free land investments
            across Gujarat.
          </p>
        </div>

        {/* 6 Features Grid with Review Card 3 Neo-Brutalist Shadow Styling */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border-2 border-[#0C1A2E] bg-white p-6 sm:p-7 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[8px_8px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[10px_10px_0px_#1D5CA9] hover:z-20 cursor-default select-none text-[#0C1A2E]"
              >
                {/* 4-point Sparkle Accent matching Review Card 3 */}
                <Sparkle className="absolute -bottom-2.5 -right-2.5 h-7 w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                <div className="relative z-10">
                  {/* Icon Container */}
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                    <Icon className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                    {feature.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed font-normal">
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
