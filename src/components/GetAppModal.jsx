"use client";

import React from "react";
import Image from "next/image";
import QRCode from "react-qr-code";
import { motion, AnimatePresence } from "framer-motion";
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

  const currentQrValue =
    activePlatform === "android" ? PLAY_STORE_URL : APP_STORE_URL;

  return (
    <AnimatePresence>
      {isGetAppOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-white/70 backdrop-blur-md select-none"
          onClick={closeGetApp}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: "spring", damping: 26, stiffness: 360 }}
            className="relative w-full max-w-[340px] sm:max-w-[370px] rounded-[2.25rem] border-2 border-[#0C1A2E] bg-white shadow-[8px_8px_0px_#0C1A2E] overflow-hidden"
          >
            {/* Top Header Banner */}
            <div className="relative h-28 sm:h-32 bg-linear-to-b from-[#EBF3FC] via-[#F4F8FD] to-white px-5 pt-3.5 border-b-2 border-[#0C1A2E]/10 overflow-hidden">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />
              <div className="pointer-events-none absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-white/60 border border-[#1D5CA9]/10" />

              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                onClick={closeGetApp}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] cursor-pointer"
              >
                <HiPlus className="h-4 w-4 rotate-45" />
              </motion.button>

              <div className="flex flex-col items-center pt-1.5">
                <Image
                  src="/logo-nav-blue.png"
                  alt="AI Jamin Logo"
                  width={130}
                  height={28}
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>

            {/* QR Code and Actions */}
            <div className="-mt-12 sm:-mt-14 flex flex-col items-center px-5 pb-5">
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.1,
                  duration: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-3.5 shadow-[4px_4px_0px_#0C1A2E] flex items-center justify-center"
              >
                <div className="h-[150px] w-[150px] flex items-center justify-center bg-white">
                  <QRCode
                    value={currentQrValue}
                    size={146}
                    level="H"
                    fgColor="#0C1A2E"
                    bgColor="#FFFFFF"
                  />
                </div>
              </motion.div>

              <h3 className="mt-3.5 text-xs sm:text-sm font-extrabold tracking-wider text-[#0C1A2E] uppercase text-center">
                SCAN ME &amp; GET THE APP
              </h3>
              <p className="mt-0.5 text-[10px] text-gray-500 text-center">
                Scan with your phone camera for{" "}
                <span className="font-bold text-[#1D5CA9]">
                  {activePlatform === "android"
                    ? "Google Play"
                    : "Apple App Store"}
                </span>
              </p>

              {/* Platform Tabs with layout spring */}
              <div className="mt-3.5 flex w-full max-w-[270px] items-center rounded-full bg-[#EBF3FC] p-1 border-2 border-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E] relative">
                <button
                  type="button"
                  onClick={() => setActivePlatform("android")}
                  className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    activePlatform === "android"
                      ? "text-white"
                      : "text-gray-600 hover:text-[#0C1A2E]"
                  }`}
                >
                  {activePlatform === "android" && (
                    <motion.div
                      layoutId="activePlatformIndicator"
                      className="absolute inset-0 rounded-full bg-[#1D5CA9] shadow-xs"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <FaGooglePlay className="h-3 w-3" />
                    <span>Android</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePlatform("ios")}
                  className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    activePlatform === "ios"
                      ? "text-white"
                      : "text-gray-600 hover:text-[#0C1A2E]"
                  }`}
                >
                  {activePlatform === "ios" && (
                    <motion.div
                      layoutId="activePlatformIndicator"
                      className="absolute inset-0 rounded-full bg-[#1D5CA9] shadow-xs"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <FaApple className="h-3.5 w-3.5" />
                    <span>iOS</span>
                  </span>
                </button>
              </div>

              <div className="mt-3.5 mb-3 flex items-center w-full max-w-[270px]">
                <div className="flex-1 border-t border-[#0C1A2E]/15" />
                <span className="px-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                  OR DIRECT DOWNLOAD
                </span>
                <div className="flex-1 border-t border-[#0C1A2E]/15" />
              </div>

              <AppDownloadButtons
                variant="compact"
                className="w-full justify-center"
              />

              <div className="mt-3.5 flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                <HiShieldCheck className="h-3.5 w-3.5 text-[#1D5CA9]" />
                <span>100% Free • Verified AnyRoR 7/12 Land Deals</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
