import React from "react";
import { HiShieldCheck } from "react-icons/hi2";
import { charges as defaultCharges } from "../app/data";

const Zeroharges = ({ charges = defaultCharges } = {}) => {
  return (
    <section
      id="charges"
      className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 scroll-mt-20"
    >
      {/* Anchor aliases */}
      <span
        id="zero-charges"
        className="absolute -top-20 block h-0 w-0 invisible"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center overflow-hidden rounded-3xl border border-white/20 bg-linear-to-br from-[#246BC2] via-[#1D5CA9] to-[#0D2D56] px-6 py-10 shadow-2xl shadow-[#1D5CA9]/30 sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Decorative ambient background glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-112.5 w-112.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-6xl">
          {/* Top: Section Header */}
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-0.5 text-xs font-semibold text-white shadow-xs backdrop-blur-md">
              <HiShieldCheck className="h-4 w-4 text-white" />
              Zero Hidden Charges • 100% Direct Deals
            </div>

            <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-3xl xl:text-4xl">
              Everything you earn,{" "}
              <span className="text-white drop-shadow-sm">stays yours</span>
            </h2>
          </div>

          {/* Main Grid: On mobile Image is on top (order-1), Cards below (order-2); On desktop Cards on left (lg:order-1), Image on right (lg:order-2) */}
          <div className="relative mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* 3D Graphic: Mobile View me UPER (order-1), Desktop par RIGHT (lg:order-2, 5 Cols) */}
            <div className="order-1 lg:order-2 relative flex items-center justify-center lg:col-span-5">
              <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-cyan-400/25 blur-3xl sm:h-64 sm:w-64" />
              <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-white/20 blur-2xl sm:h-44 sm:w-44" />

              {/* Grounded drop-shadow base underneath the 3D graphic */}
              <div className="pointer-events-none absolute bottom-1 h-5 w-36 rounded-full bg-black/45 blur-md sm:w-48" />

              <img
                src="/zerobg.png"
                alt="0% charges"
                className="relative max-h-45 sm:max-h-55 lg:max-h-65 xl:max-h-70 w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] transition-all duration-500 hover:scale-105"
              />
            </div>

            {/* 4 Focused Metric Cards: Mobile View me NICHE (order-2), Desktop par LEFT (lg:order-1, 7 Cols) */}
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
              {charges.map((item) => (
                <div
                  key={item.label}
                  className="group relative flex flex-col justify-center overflow-hidden rounded-2xl sm:rounded-3xl border border-white/95 bg-white p-5 sm:p-6 lg:py-6 lg:px-7 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12),0_4px_10px_-2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:border-cyan-200 hover:shadow-2xl hover:shadow-[#0D2D56]/25"
                >
                  {/* Top-right soft gradient accent with hover bloom */}
                  <div className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-linear-to-br from-sky-200/70 via-cyan-200/40 to-transparent blur-md opacity-80 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                  <div className="relative">
                    {/* Big Bold Number with interactive hover pulse */}
                    <span className="block text-3xl font-black tracking-tight text-[#1D5CA9] transition-all duration-300 group-hover:scale-105 group-hover:text-[#134682] sm:text-4xl lg:text-5xl">
                      {item.value}
                    </span>

                    {/* Label Title */}
                    <h3 className="mt-1 text-sm font-bold tracking-tight text-gray-900 transition-colors group-hover:text-[#1D5CA9] sm:text-base lg:text-lg">
                      {item.label}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Zeroharges;
