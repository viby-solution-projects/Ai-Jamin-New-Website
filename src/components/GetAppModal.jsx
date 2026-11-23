"use client";

import React from "react";
import QRCode from "react-qr-code";
import { HiPlus, HiShieldCheck } from "react-icons/hi2";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { useGetApp } from "../context/GetAppContext";
import AppDownloadButtons, {
  PLAY_STORE_URL,
  APP_STORE_URL,
} from "./AppDownloadButtons";

export default function GetAppModal() {
  const { isGetAppOpen, closeGetApp, activePlatform, setActivePlatform } =
    useGetApp();

  if (!isGetAppOpen) return null;

  const currentQrValue =
    activePlatform === "android" ? PLAY_STORE_URL : APP_STORE_URL;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/65 backdrop-blur-md select-none transition-all duration-300"
      onClick={closeGetApp}
    >
      {/* Modal Card Container with Black Shadow & Border */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[340px] sm:max-w-[370px] rounded-[2.25rem] border-2 border-[#0C1A2E] bg-white shadow-[8px_8px_0px_#0C1A2E] overflow-hidden transition-all duration-300 scale-100"
      >
        {/* Top Header Banner: Light White/Sky theme */}
        <div className="relative h-28 sm:h-32 bg-linear-to-b from-[#EBF3FC] via-[#F4F8FD] to-white px-5 pt-3.5 border-b-2 border-[#0C1A2E]/10 overflow-hidden">
          {/* Subtle decorative aura */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />
          <div className="pointer-events-none absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-white/60 border border-[#1D5CA9]/10" />

          {/* Close Button styled exactly like FAQs icon */}
          <button
            type="button"
            onClick={closeGetApp}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] transition-all duration-300 hover:bg-[#1D5CA9] hover:text-white hover:scale-105 active:scale-95 cursor-pointer"
          >
            <HiPlus className="h-4 w-4 rotate-45" />
          </button>

          {/* Brand Logo & Subtitle */}
          <div className="flex flex-col items-center pt-1.5">
            <img
              src="/logo-nav-blue.png"
              onError={(e) => {
                e.currentTarget.src = "/Logo-blue.png";
              }}
              alt="AI Jamin Logo"
              className="h-7 w-auto object-contain"
            />
          </div>
        </div>

        {/* QR Code Section: Centered */}
        <div className="-mt-12 sm:-mt-14 flex flex-col items-center px-5 pb-5">
          {/* Framed QR Code Box with Black Border and Black Shadow */}
          <div className="relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-3.5 shadow-[4px_4px_0px_#0C1A2E] flex items-center justify-center">
            <div className="h-[150px] w-[150px] flex items-center justify-center bg-white">
              <QRCode
                value={currentQrValue}
                size={146}
                level="H"
                fgColor="#0C1A2E"
                bgColor="#FFFFFF"
              />
            </div>
          </div>

          {/* Headline matching reference */}
          <h3 className="mt-3.5 text-xs sm:text-sm font-extrabold tracking-wider text-[#0C1A2E] uppercase text-center">
            SCAN ME &amp; GET THE APP
          </h3>
          <p className="mt-0.5 text-[10px] text-gray-500 text-center">
            Scan with your phone camera for{" "}
            <span className="font-bold text-[#1D5CA9]">
              {activePlatform === "android" ? "Google Play" : "Apple App Store"}
            </span>
          </p>

          {/* Android vs iOS Selector Tabs with Black Border & Black Shadow */}
          <div className="mt-3.5 flex w-full max-w-[270px] items-center rounded-full bg-[#EBF3FC] p-1 border-2 border-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E]">
            <button
              type="button"
              onClick={() => setActivePlatform("android")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-bold transition-all cursor-pointer ${
                activePlatform === "android"
                  ? "bg-[#1D5CA9] text-white shadow-xs"
                  : "text-gray-600 hover:text-[#0C1A2E]"
              }`}
            >
              <FaGooglePlay className="h-3 w-3" />
              <span>Android</span>
            </button>

            <button
              type="button"
              onClick={() => setActivePlatform("ios")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-bold transition-all cursor-pointer ${
                activePlatform === "ios"
                  ? "bg-[#1D5CA9] text-white shadow-xs"
                  : "text-gray-600 hover:text-[#0C1A2E]"
              }`}
            >
              <FaApple className="h-3.5 w-3.5" />
              <span>iOS</span>
            </button>
          </div>

          {/* Divider */}
          <div className="mt-3.5 mb-3 flex items-center w-full max-w-[270px]">
            <div className="flex-1 border-t border-[#0C1A2E]/15" />
            <span className="px-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">
              OR DIRECT DOWNLOAD
            </span>
            <div className="flex-1 border-t border-[#0C1A2E]/15" />
          </div>

          {/* Direct Store Download Buttons */}
          <AppDownloadButtons
            variant="compact"
            className="w-full justify-center"
          />

          {/* Reassurance Trust Line */}
          <div className="mt-3.5 flex items-center gap-1 text-[10px] text-gray-500 font-medium">
            <HiShieldCheck className="h-3.5 w-3.5 text-[#1D5CA9]" />
            <span>100% Free • Verified AnyRoR 7/12 Land Deals</span>
          </div>
        </div>
      </div>
    </div>
  );
}
