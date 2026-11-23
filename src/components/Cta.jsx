"use client";

import React from "react";
import {
  HiOutlinePaperAirplane,
  HiOutlinePhoto,
  HiOutlineUser,
  HiArrowRight,
  HiShieldCheck,
} from "react-icons/hi2";
import { HiHome } from "react-icons/hi";
import { IoCellular, IoWifi, IoBatteryFull } from "react-icons/io5";

// Apple Logo Vector Icon
const AppleIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 170 170" fill="currentColor" className={className}>
    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.59-7.79-11.71-14.25-5.69-8.91-10.15-18.77-13.38-29.58-3.23-10.8-4.85-21.5-4.85-32.08 0-14.76 3.8-27.27 11.39-37.52 7.6-10.25 17.3-15.48 29.13-15.69 4.35 0 9.4 1.15 15.15 3.44 5.75 2.3 9.48 3.51 11.19 3.63 1.37-.12 5.34-1.45 11.91-4 6.57-2.54 12.01-3.64 16.32-3.29 12.57.96 22.84 5.86 30.82 14.71-10.98 6.64-16.35 15.69-16.1 27.16.25 9.07 3.73 16.71 10.44 22.92 6.71 6.2 14.67 9.87 23.88 11.01-2.22 6.78-4.85 13.78-7.89 21-.49 1.14-.99 2.27-1.49 3.4zM119.22 31.84c0-7.3 2.65-14.15 7.94-20.55 5.29-6.4 11.77-10.28 19.45-11.64.44 1.34.66 2.67.66 3.99 0 7.37-2.73 14.33-8.2 20.89-5.46 6.56-11.98 10.35-19.55 11.38-.2-1.38-.3-2.74-.3-4.07z" />
  </svg>
);

// Google Play Logo Vector Icon
const PlayStoreIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 512 512" fill="currentColor" className={className}>
    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
  </svg>
);

const Cta = () => {
  return (
    <section
      id="sell"
      className="relative bg-white px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8 scroll-mt-10 overflow-visible"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Main Banner Card (Overflow visible so phone can pop out at top) */}
        <div className="relative rounded-[2.5rem] sm:rounded-[3rem] border-2 border-[#0C1A2E] bg-linear-to-br from-[#E8F1FC] via-[#DBEAFE] to-[#CFE3FB] px-6 pt-12 pb-0 sm:px-12 sm:pt-16 sm:pb-0 lg:px-16 lg:pt-14 lg:pb-0 shadow-[8px_8px_0px_#0C1A2E]">
          {/* Internal clipped container for the concentric background aura circles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem] sm:rounded-[3rem]">
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[620px] sm:w-[620px] rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[460px] sm:w-[460px] rounded-full bg-white/45 border border-white/60" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] rounded-full bg-white/65" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Heading, Minimal Content, App Badges */}
            <div className="lg:col-span-7 flex flex-col justify-center pb-12 sm:pb-16 lg:pb-14">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl lg:leading-[1.18]">
                AI Jamin,{" "}
                <span className="font-serif italic font-normal text-[#1D5CA9]">
                  your partner
                </span>
                <br className="hidden sm:inline" /> in Gujarat land deals.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed max-w-md">
                Find and explore verified land parcels, official AnyRoR 7/12
                records, and direct deals from anywhere with our mobile
                platform.
              </p>

              {/* Store Download Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#download-ios"
                  className="group flex items-center gap-3 rounded-xl border border-black bg-black px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:bg-[#1D5CA9] hover:border-[#1D5CA9] hover:scale-105 active:scale-95"
                >
                  <AppleIcon className="h-6 w-6 fill-white shrink-0" />
                  <div className="flex flex-col text-left leading-none">
                    <span className="text-[10px] text-gray-300 font-medium tracking-tight">
                      Download on the
                    </span>
                    <span className="text-sm font-bold tracking-tight text-white mt-0.5">
                      App Store
                    </span>
                  </div>
                </a>

                <a
                  href="#download-android"
                  className="group flex items-center gap-3 rounded-xl border border-black bg-black px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:bg-[#1D5CA9] hover:border-[#1D5CA9] hover:scale-105 active:scale-95"
                >
                  <PlayStoreIcon className="h-5 w-5 fill-white shrink-0" />
                  <div className="flex flex-col text-left leading-none">
                    <span className="text-[10px] text-gray-300 font-medium tracking-tight uppercase">
                      Get it on
                    </span>
                    <span className="text-sm font-bold tracking-tight text-white mt-0.5">
                      Play Store
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Floating iPhone Mockup sitting flush at card bottom */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-end">
              <div className="relative w-[285px] sm:w-[310px] lg:-mt-24 rounded-t-[44px] rounded-b-none border-[7px] border-b-0 border-[#0C1A2E] bg-white pt-3.5 px-3.5 pb-2 shadow-[0_20px_40px_-15px_rgba(12,26,46,0.3)] select-none transition-transform duration-300 hover:scale-[1.01]">
                {/* Phone Top Notch / Dynamic Island & Status Bar */}
                <div className="relative mx-auto mb-3 flex items-center justify-between px-2 pt-1">
                  <span className="text-[11px] font-bold text-[#0C1A2E]">
                    9:41
                  </span>
                  <div className="absolute left-1/2 -translate-x-1/2 h-4.5 w-20 rounded-full bg-black shadow-xs flex items-center justify-end pr-2">
                    <div className="h-2 w-2 rounded-full bg-[#1A2639]/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[#0C1A2E]">
                    <IoCellular className="h-3 w-3" title="Signal" />
                    <IoWifi className="h-3 w-3" title="Wi-Fi" />
                    <IoBatteryFull className="h-3.5 w-3.5" title="Battery" />
                  </div>
                </div>

                {/* Screen Header */}
                <div className="px-1">
                  <span className="block text-[11px] font-medium text-gray-500">
                    Hello
                  </span>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-extrabold text-[#0C1A2E]">
                      Hardik Patel
                    </h4>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FC] px-2 py-0.5 text-[9px] font-bold text-[#1D5CA9] border border-[#1D5CA9]/30">
                      <HiShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>
                </div>

                {/* Filter Chips matching screenshot */}
                <div className="mt-3.5 flex items-center gap-1.5 px-0.5">
                  <span className="cursor-pointer rounded-full bg-[#0C1A2E] px-3 py-1 text-[10px] font-bold text-white shadow-xs">
                    Agricultural
                  </span>
                  <span className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[10px] font-semibold text-gray-600">
                    Non-Agri
                  </span>
                  <span className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[10px] font-semibold text-gray-600">
                    Commercial
                  </span>
                </div>

                {/* Popular Workouts / Land Parcels Card */}
                <div className="mt-4">
                  <span className="block text-[11px] font-bold text-[#0C1A2E] px-1 mb-1.5">
                    Popular Land Parcels
                  </span>

                  <div className="relative h-34 w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm group">
                    <img
                      src="/Agricultural%201.jpg"
                      alt="Featured Land"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#0C1A2E]/90 via-[#0C1A2E]/40 to-transparent" />

                    {/* Card Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between p-2.5 text-white">
                      <span className="text-[9px] font-medium text-white/80">
                        Surat • Kamrej
                      </span>

                      <div className="flex items-end justify-between">
                        <div>
                          <h5 className="text-xs font-bold leading-tight">
                            Fertile Farmland
                          </h5>
                          <div className="mt-1 flex items-center gap-1.5">
                            <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[8px] font-semibold backdrop-blur-xs">
                              10 Bigha
                            </span>
                            <span className="rounded-md bg-[#1D5CA9] px-1.5 py-0.5 text-[8px] font-extrabold text-white">
                              ₹45 Lakh
                            </span>
                          </div>
                        </div>

                        {/* Action Circle Button matching screenshot */}
                        <div className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-white text-[#0C1A2E] shadow-sm">
                          <HiArrowRight className="h-3 w-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Today Plan / Updates Section */}
                <div className="mt-3.5 px-1">
                  <span className="block text-[11px] font-bold text-[#0C1A2E] mb-1.5">
                    Today&apos;s Verified Deals
                  </span>
                  <div className="rounded-xl border border-gray-100 bg-slate-50/80 p-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <div>
                        <p className="text-[10px] font-bold text-gray-800 leading-none">
                          AnyRoR 7/12 Certified
                        </p>
                        <p className="text-[8px] text-gray-500 mt-0.5">
                          Survey #142 • Navsari
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-[#1D5CA9] bg-[#EBF3FC] px-1.5 py-0.5 rounded-md">
                      Active
                    </span>
                  </div>
                </div>

                {/* Floating Bottom Nav Bar matching the dark dock in screenshot */}
                <div className="mt-4 rounded-2xl bg-[#0C1A2E] p-1.5 flex items-center justify-around shadow-lg">
                  <div className="flex items-center gap-1 rounded-xl bg-[#1D5CA9] px-2.5 py-1 text-white shadow-xs">
                    <HiHome className="h-3.5 w-3.5" />
                    <span className="text-[9px] font-bold">Home</span>
                  </div>
                  <HiOutlinePaperAirplane className="h-4 w-4 text-white/70" />
                  <HiOutlinePhoto className="h-4 w-4 text-white/70" />
                  <HiOutlineUser className="h-4 w-4 text-white/70" />
                </div>

                {/* iPhone Home Indicator Bar */}
                <div className="mx-auto mt-3 mb-1 h-1 w-28 rounded-full bg-[#0C1A2E]/25" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
