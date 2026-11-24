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
import AppDownloadButtons from "./AppDownloadButtons";
import { useGetApp } from "../context/GetAppContext";

const Cta = () => {
  const { openGetApp } = useGetApp();
  return (
    <section
      id="sell"
      className="relative bg-white px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 border-t border-slate-200/60 scroll-mt-20 overflow-visible"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Main Banner Card (Overflow visible so phone can pop out at top) */}
        <div className="relative rounded-[2.5rem] sm:rounded-[3rem] border-2 border-[#0C1A2E] bg-linear-to-br from-[#E8F1FC] via-[#DBEAFE] to-[#CFE3FB] px-6 pt-10 pb-0 sm:px-12 sm:pt-12 sm:pb-0 lg:px-16 lg:pt-12 lg:pb-0 shadow-[8px_8px_0px_#0C1A2E]">
          {/* Internal clipped container for the concentric background aura circles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem] sm:rounded-[3rem]">
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[620px] sm:w-[620px] rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[460px] sm:w-[460px] rounded-full bg-white/45 border border-white/60" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] rounded-full bg-white/65" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Heading, Minimal Content, App Badges */}
            <div className="lg:col-span-7 flex flex-col justify-center pb-10 sm:pb-12 lg:pb-14">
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
              <AppDownloadButtons
                variant="dark"
                className="mt-8"
                onStoreClick={(platform) => openGetApp(platform)}
              />
            </div>

            {/* Right Column: Floating iPhone Mockup sitting flush at card bottom */}
            <div className="lg:col-span-5 flex justify-center lg:justify-center items-end">
              <div className="relative w-[285px] sm:w-[310px] sm:-mt-12 lg:-mt-26 rounded-t-[44px] rounded-b-none border-[7px] border-b-0 border-[#0C1A2E] bg-white pt-4 px-3.5 pb-2 shadow-[0_20px_40px_-15px_rgba(12,26,46,0.3)] select-none">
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

                  <div className="relative h-34 w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                    <img
                      src="/Agricultural%201.jpg"
                      alt="Featured Land"
                      className="h-full w-full object-cover"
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
