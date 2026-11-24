"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";

function ContactContent() {
  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-16 sm:pt-17 select-none overflow-x-hidden flex flex-col justify-between">
      {/* ========================================================= */}
      {/* SECTION: FULLSCREEN MAP HERO - CONTACT US & ANCHORED CARD */}
      {/* ========================================================= */}
      <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-6 sm:pt-8 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* ========================================================= */}
        {/* FULLSCREEN MAP BACKGROUND LAYER (map.png)                 */}
        {/* ========================================================= */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <Image
            src="/map.png"
            alt="Central Business Hub Navsari Map"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-[69%_45%]"
          />

          {/* Top White Gradient: Pure white at the top fading smoothly into map */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFDFD] via-[#FDFDFD]/80 via-22% to-transparent" />

          {/* Bottom Soft Fade into Page / Contact Cards */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FDFDFD] via-[#FDFDFD]/85 to-transparent" />
        </div>

        {/* ========================================================= */}
        {/* TOP HEADER CONTENT                                        */}
        {/* ========================================================= */}
        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0C1A2E] tracking-tight leading-tight">
            Contact Us
          </h1>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-500 font-normal leading-relaxed max-w-xl mx-auto">
            Have any questions or need direct land verification in Gujarat?
            Reach out to our team.
          </p>
        </div>

        {/* ========================================================= */}
        {/* CARD POSITIONED DIRECTLY ON TOP OF LOCATION PIN (69%, 44.5%) */}
        {/* ========================================================= */}
        <div className="relative z-20 w-full max-w-6xl mx-auto h-[280px] sm:h-[340px] md:h-[380px] pointer-events-none">
          <div
            className="absolute transition-transform duration-300 pointer-events-auto hover:scale-[1.03]"
            style={{
              left: "69%",
              top: "44.5%",
              transform: "translate(-50%, -100%)",
            }}
          >
            {/* Location Card */}
            <div className="relative w-[210px] sm:w-[245px] rounded-2xl border border-gray-200/90 bg-white p-2 sm:p-2.5 shadow-[0_20px_45px_-12px_rgba(29,92,169,0.35)] backdrop-blur-xl mb-2">
              {/* Card Thumbnail Image */}
              <div className="relative h-26 sm:h-30 w-full rounded-xl overflow-hidden shadow-2xs bg-gray-100">
                <Image
                  src="/cbh.webp"
                  alt="Central Business Hub"
                  fill
                  sizes="245px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                {/* Location Badge on Top Right */}
                <div className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-[#1D5CA9] shadow-xs border border-gray-100">
                  <HiOutlineMapPin className="h-3 w-3 text-[#1D5CA9]" />
                  <span>Navsari</span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="mt-2 px-0.5 text-left">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0C1A2E] leading-snug">
                  Central Business Hub
                </h3>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                  <HiOutlineMapPin className="h-3 w-3 text-[#1D5CA9] shrink-0" />
                  <span>Navsari, Gujarat</span>
                </div>
              </div>

              {/* Downward Speech Bubble Pointer */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-white drop-shadow-xs" />
              </div>
            </div>

            {/* Pulsing Beacon Anchor Ring on the Map's Red Pin */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
              <span className="h-5 w-5 rounded-full bg-[#1D5CA9]/40 animate-ping absolute" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1D5CA9] border-2 border-white shadow-xs relative" />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CONTACT DETAILS CARDS                                    */}
        {/* ========================================================= */}
        <div className="relative z-20 mx-auto w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
          {/* 1. Phone */}
          <a
            href="tel:+919825012345"
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white/95 p-3.5 shadow-2xs hover:shadow-md hover:border-[#1D5CA9]/40 transition-all backdrop-blur-md group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlinePhone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Call Support
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0C1A2E] group-hover:text-[#1D5CA9] transition-colors truncate block">
                +91 98250 12345
              </span>
            </div>
          </a>

          {/* 2. WhatsApp */}
          <a
            href="https://wa.me/919825012345?text=Hello%20AI%20Jamin!%20I%20want%20to%20connect%20with%20your%20desk."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white/95 p-3.5 shadow-2xs hover:shadow-md hover:border-[#1D5CA9]/40 transition-all backdrop-blur-md group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlineChatBubbleLeftRight className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                WhatsApp Desk
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0C1A2E] group-hover:text-[#1D5CA9] transition-colors truncate block">
                +91 98250 12345
              </span>
            </div>
          </a>

          {/* 3. Email */}
          <a
            href="mailto:support@aijamin.com"
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white/95 p-3.5 shadow-2xs hover:shadow-md hover:border-[#1D5CA9]/40 transition-all backdrop-blur-md group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlineEnvelope className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Official Email
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0C1A2E] group-hover:text-[#1D5CA9] transition-colors truncate block">
                support@aijamin.com
              </span>
            </div>
          </a>

          {/* 4. Office */}
          <div className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white/95 p-3.5 shadow-2xs backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FC] text-[#1D5CA9]">
              <HiOutlineMapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Office Location
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0C1A2E] truncate block">
                Navsari &amp; Surat, Gujarat
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer and App Modal */}
      <Footer />
      <GetAppModal />
    </main>
  );
}

export default function ContactPage() {
  return (
    <GetAppProvider>
      <Navbar />
      <ContactContent />
    </GetAppProvider>
  );
}
