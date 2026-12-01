"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";

export default function LegalPageLayout({
  title,
  lastUpdated = "August 20, 2026",
  children,
}) {
  React.useEffect(() => {
    if (title) {
      document.title = `${title} | AI Jamin`;
    }
  }, [title]);

  return (
    <GetAppProvider>
      <Navbar />
      <main className="min-h-screen bg-[#FDFDFD] flex flex-col justify-between">
        <div className="w-full">
          {/* Top Hero Banner matching Brand Blue Gradient */}
          <section className="relative w-full bg-linear-to-br from-[#103366] via-[#1D5CA9] to-[#2F79D4] pt-28 sm:pt-36 pb-16 sm:pb-22 overflow-hidden text-center">
            {/* Ambient glowing radial effects */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Top-center sky blue glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[260px] bg-sky-300/25 blur-[95px] rounded-full pointer-events-none" />
              {/* Soft icy blue accent orb */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[720px] h-[180px] bg-[#deecff]/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0C1A2E]/25 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                {title}
              </h1>
              {lastUpdated && (
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-[#deecff] font-medium">
                  Last updated on {lastUpdated}
                </p>
              )}
            </div>

            {/* Subtle bottom glowing border */}
            <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          </section>

          {/* Document Content Area - Directly visible without scroll opacity blocking */}
          <section className="w-full bg-[#FDFDFD] py-10 sm:py-16 md:py-20">
            <div className="max-w-4xl mx-auto px-5 sm:px-8">
              <div className="text-gray-800 leading-relaxed text-sm sm:text-base font-sans space-y-10 sm:space-y-12">
                {children}
              </div>
            </div>
          </section>
        </div>

        <Footer />
        <GetAppModal />
      </main>
    </GetAppProvider>
  );
}
