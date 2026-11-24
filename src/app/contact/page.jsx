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
    <main className="min-h-screen bg-[#FDFDFD] pt-16 sm:pt-20 select-none overflow-x-hidden flex flex-col justify-between">
      {/* ========================================================= */}
      {/* SECTION: CONTACT US (No Background Image - Pure Clean)    */}
      {/* ========================================================= */}
      <section className="relative w-full flex-1 flex flex-col justify-between pt-6 sm:pt-8 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8">
        {/* TOP HEADER CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FC] px-3.5 py-1 text-xs font-bold text-[#1D5CA9] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1D5CA9] animate-pulse" />
            <span>Central Business Hub • Navsari, Gujarat</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0C1A2E] tracking-tight leading-tight">
            Contact Us
          </h1>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-500 font-normal leading-relaxed max-w-xl mx-auto">
            Have any questions or need direct land verification in Gujarat?
            Reach out to our team.
          </p>
        </div>

        {/* CENTRAL LOCATION CARD (Clean, Centered, cbh.webp) */}
        <div className="relative z-10 mx-auto my-8 sm:my-10 w-full max-w-[280px] sm:max-w-[320px]">
          <div className="w-full rounded-2xl border border-gray-200/90 bg-white p-2.5 sm:p-3 shadow-sm hover:shadow-md transition-shadow">
            {/* Card Thumbnail Image (cbh.webp) */}
            <div className="relative h-36 sm:h-44 w-full rounded-xl overflow-hidden shadow-2xs bg-gray-100">
              <Image
                src="/cbh.webp"
                alt="Central Business Hub"
                fill
                priority
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Location Badge on Top Right */}
              <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-[#1D5CA9] shadow-xs border border-gray-100">
                <HiOutlineMapPin className="h-3 w-3 text-[#1D5CA9]" />
                <span>Navsari</span>
              </div>
            </div>

            {/* Card Meta Content */}
            <div className="mt-3 px-1 text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#1D5CA9]">
                Corporate Desk
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0C1A2E] leading-snug mt-0.5">
                Central Business Hub
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                <HiOutlineMapPin className="h-3.5 w-3.5 text-[#1D5CA9] shrink-0" />
                <span>Luncikui - Gandevi Rd, Navsari, Gujarat</span>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT DETAILS CARDS */}
        <div className="relative z-10 mx-auto w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
          {/* 1. Phone */}
          <a
            href="tel:+919825012345"
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white p-3.5 shadow-2xs hover:shadow-sm hover:border-[#1D5CA9]/40 transition-all group"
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
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white p-3.5 shadow-2xs hover:shadow-sm hover:border-[#1D5CA9]/40 transition-all group cursor-pointer"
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
            className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white p-3.5 shadow-2xs hover:shadow-sm hover:border-[#1D5CA9]/40 transition-all group"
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
          <div className="flex items-center gap-3 rounded-2xl border border-gray-200/90 bg-white p-3.5 shadow-2xs">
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
