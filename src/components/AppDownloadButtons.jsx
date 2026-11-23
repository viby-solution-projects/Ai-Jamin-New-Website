"use client";

import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.aijamin.app";
export const APP_STORE_URL =
  "https://apps.apple.com/app/ai-jamin/id123456789";

export default function AppDownloadButtons({
  className = "",
  variant = "dark", // "dark" | "glass" | "compact"
  onStoreClick,
}) {
  const isGlass = variant === "glass";
  const isCompact = variant === "compact";

  const baseBtnClass = isGlass
    ? "group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/20 bg-black/60 px-5 sm:px-6 py-2.5 sm:py-3 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-white/40 hover:bg-black/80 active:scale-95"
    : isCompact
    ? "group flex items-center gap-2.5 rounded-xl border border-[#0C1A2E] bg-[#0C1A2E] px-3.5 py-2 text-white shadow-md transition-all duration-200 hover:bg-[#1D5CA9] hover:border-[#1D5CA9] hover:scale-[1.02] active:scale-95"
    : "group flex items-center gap-3 rounded-xl border border-[#0C1A2E] bg-[#0C1A2E] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:bg-[#1D5CA9] hover:border-[#1D5CA9] hover:scale-105 active:scale-95";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {/* Google Play */}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (onStoreClick) onStoreClick("android", e);
        }}
        className={baseBtnClass}
        aria-label="Get it on Google Play"
      >
        <FaGooglePlay
          className={`${
            isCompact ? "h-4.5 w-4.5" : "h-5.5 w-5.5"
          } shrink-0 text-white transition-transform duration-200 group-hover:scale-110`}
        />
        <div className="flex flex-col text-left leading-none">
          <span className="text-[9px] font-medium tracking-tight uppercase text-gray-300">
            GET IT ON
          </span>
          <span
            className={`${
              isCompact ? "text-xs" : "text-sm"
            } font-bold tracking-tight text-white mt-0.5`}
          >
            Google Play
          </span>
        </div>
      </a>

      {/* App Store */}
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (onStoreClick) onStoreClick("ios", e);
        }}
        className={baseBtnClass}
        aria-label="Download on the App Store"
      >
        <FaApple
          className={`${
            isCompact ? "h-5 w-5" : "h-6 w-6"
          } shrink-0 text-white transition-transform duration-200 group-hover:scale-110`}
        />
        <div className="flex flex-col text-left leading-none">
          <span className="text-[9px] font-medium tracking-tight text-gray-300">
            Download on the
          </span>
          <span
            className={`${
              isCompact ? "text-xs" : "text-sm"
            } font-bold tracking-tight text-white mt-0.5`}
          >
            App Store
          </span>
        </div>
      </a>
    </div>
  );
}
