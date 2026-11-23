"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiArrowTopRightOnSquare,
  HiOutlineClock,
  HiCheck,
  HiOutlineDocumentDuplicate,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";

// 4-point Sparkle Star with dark outline matching AI Jamin design system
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

// Dot Matrix Background Accent (signature ::: pattern)
const DotMatrix = ({
  className = "",
  rows = 4,
  cols = 4,
  dotClass = "bg-[#0C1A2E]",
}) => (
  <div
    className={`pointer-events-none select-none grid gap-1.5 ${className}`}
    style={{
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    }}
  >
    {[...Array(rows * cols)].map((_, i) => (
      <span key={i} className={`h-1 w-1 rounded-full ${dotClass}`} />
    ))}
  </div>
);

function ContactContent() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#FDFDFD] pt-28 sm:pt-32 pb-20 overflow-hidden">
      {/* Background Decorative Ambient Dots */}
      <DotMatrix
        rows={4}
        cols={5}
        className="absolute top-24 left-6 sm:left-12 opacity-20 hidden md:grid"
      />
      <DotMatrix
        rows={5}
        cols={4}
        className="absolute top-36 right-8 sm:right-16 opacity-20 hidden md:grid"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Live Status Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C1A2E] bg-[#EBF3FC] px-4 py-1.5 text-xs font-bold text-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Direct Support Desk • Gujarat</span>
          </div>
        </div>

        {/* Header Section */}
        <div className="mt-5 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0C1A2E] tracking-tight">
            Get in touch with{" "}
            <span className="font-serif italic font-normal text-[#1D5CA9]">
              AI Jamin
            </span>
          </h1>

          {/* Wireframe Signature Double Underline */}
          <div className="mx-auto mt-3 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-sm sm:text-base text-gray-600 font-medium">
            Direct communication for land inquiries, AnyRoR 7/12 record checks,
            and verified property consultations across South Gujarat.
          </p>
        </div>

        {/* Two-Column Executive Grid */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Action Channels (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* 1. Phone Support Card */}
            <div className="group relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-5 sm:p-6 shadow-[5px_5px_0px_#0C1A2E] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9]">
              <Sparkle className="absolute -bottom-2 -right-2 h-5 w-5 pointer-events-none transition-transform duration-300 group-hover:scale-125" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] transition-colors group-hover:bg-[#1D5CA9] group-hover:text-white">
                    <HiOutlinePhone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1D5CA9]">
                        Phone Line
                      </span>
                    </div>
                    <a
                      href="tel:+919825012345"
                      className="block text-xl sm:text-2xl font-extrabold text-[#0C1A2E] hover:text-[#1D5CA9] transition-colors"
                    >
                      +91 98250 12345
                    </a>
                    <div className="text-xs text-gray-500 font-medium mt-0.5">
                      Alt: +91 (0261) 280-9900 • Mon – Sat (9AM – 7PM)
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleCopy("+91 98250 12345", "phone")}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0C1A2E] bg-slate-50 px-3 py-2 text-xs font-bold text-[#0C1A2E] shadow-[2px_2px_0px_#0C1A2E] hover:bg-white active:scale-95 transition-all cursor-pointer"
                    title="Copy Phone Number"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <HiCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <HiOutlineDocumentDuplicate className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href="tel:+919825012345"
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0C1A2E] bg-[#1D5CA9] px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_#0C1A2E] hover:bg-[#154682] active:scale-95 transition-all"
                  >
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. WhatsApp Direct Card (Highlight) */}
            <div className="group relative rounded-2xl border-2 border-[#0C1A2E] bg-linear-to-r from-emerald-50/50 via-white to-white p-5 sm:p-6 shadow-[5px_5px_0px_#0C1A2E] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#10B981]">
              <Sparkle className="absolute -bottom-2 -right-2 h-5 w-5 pointer-events-none transition-transform duration-300 group-hover:scale-125" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-emerald-100 text-emerald-700 shadow-[2px_2px_0px_#0C1A2E] transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <FaWhatsapp className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        WhatsApp Chat
                      </span>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 border border-emerald-300">
                        Fastest Reply
                      </span>
                    </div>
                    <a
                      href="https://wa.me/919825012345?text=Hello%20AI%20Jamin%2C%20I%20have%20an%20inquiry%20regarding%20land%20in%20Gujarat."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xl sm:text-2xl font-extrabold text-[#0C1A2E] hover:text-emerald-700 transition-colors"
                    >
                      +91 98250 12345
                    </a>
                    <div className="text-xs text-gray-500 font-medium mt-0.5">
                      Send survey numbers, TP/DP queries & site visit requests
                    </div>
                  </div>
                </div>

                {/* Start Chat Button */}
                <a
                  href="https://wa.me/919825012345?text=Hello%20AI%20Jamin%2C%20I%20have%20an%20inquiry%20regarding%20land%20in%20Gujarat."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#0C1A2E] bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_#0C1A2E] hover:bg-emerald-700 active:scale-95 transition-all self-start sm:self-center"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>Start Chat</span>
                </a>
              </div>
            </div>

            {/* 3. Official Email Card */}
            <div className="group relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-5 sm:p-6 shadow-[5px_5px_0px_#0C1A2E] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9]">
              <Sparkle className="absolute -bottom-2 -right-2 h-5 w-5 pointer-events-none transition-transform duration-300 group-hover:scale-125" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] transition-colors group-hover:bg-[#1D5CA9] group-hover:text-white">
                    <HiOutlineEnvelope className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D5CA9]">
                      Official Email
                    </span>
                    <a
                      href="mailto:support@aijamin.in"
                      className="block text-xl sm:text-2xl font-extrabold text-[#0C1A2E] hover:text-[#1D5CA9] transition-colors"
                    >
                      support@aijamin.in
                    </a>
                    <div className="text-xs text-gray-500 font-medium mt-0.5">
                      For verified land submissions:{" "}
                      <span className="font-semibold text-gray-700">
                        deals@aijamin.in
                      </span>
                    </div>
                  </div>
                </div>

                {/* Email Action Buttons */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleCopy("support@aijamin.in", "email")}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0C1A2E] bg-slate-50 px-3 py-2 text-xs font-bold text-[#0C1A2E] shadow-[2px_2px_0px_#0C1A2E] hover:bg-white active:scale-95 transition-all cursor-pointer"
                    title="Copy Email Address"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <HiCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <HiOutlineDocumentDuplicate className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href="mailto:support@aijamin.in"
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0C1A2E] bg-white px-4 py-2 text-xs font-bold text-[#0C1A2E] shadow-[2px_2px_0px_#0C1A2E] hover:bg-[#1D5CA9] hover:text-white active:scale-95 transition-all"
                  >
                    <span>Send Mail</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Headquarters & Trust Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border-2 border-[#0C1A2E] bg-[#F4F8FD] p-6 sm:p-7 shadow-[6px_6px_0px_#0C1A2E] flex flex-col justify-between">
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between border-b border-[#0C1A2E]/15 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#0C1A2E] bg-white text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                      <HiOutlineMapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D5CA9]">
                        Headquarters
                      </div>
                      <div className="text-sm font-black text-[#0C1A2E]">
                        Surat, Gujarat
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-gray-500 bg-white/80 px-2 py-0.5 rounded-md border border-gray-200">
                    21.17° N, 72.83° E
                  </span>
                </div>

                {/* Office Location Details */}
                <div className="mt-5">
                  <h3 className="text-lg font-extrabold text-[#0C1A2E]">
                    AI Jamin Technologies
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed font-medium">
                    Ring Road Commercial Hub, Near Surat Central Corridor,
                    <br />
                    Surat, Gujarat – 395002, India.
                  </p>
                </div>

                {/* Guarantees / Direct Touchpoint Highlights */}
                <div className="mt-6 space-y-2.5 border-t border-[#0C1A2E]/10 pt-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0C1A2E]">
                    <HiOutlineShieldCheck className="h-4 w-4 text-[#1D5CA9] shrink-0" />
                    <span>0% Brokerage & Zero Hidden Fee Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0C1A2E]">
                    <HiOutlineShieldCheck className="h-4 w-4 text-[#1D5CA9] shrink-0" />
                    <span>Official AnyRoR 7/12 & TP Record Guidance</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0C1A2E]">
                    <HiOutlineShieldCheck className="h-4 w-4 text-[#1D5CA9] shrink-0" />
                    <span>Communication in Gujarati, Hindi & English</span>
                  </div>
                </div>

                {/* Timings Box */}
                <div className="mt-6 rounded-2xl border-2 border-[#0C1A2E] bg-white p-4 shadow-[3px_3px_0px_#0C1A2E]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1D5CA9] uppercase tracking-wide">
                    <HiOutlineClock className="h-4 w-4" />
                    <span>Support Desk Timings</span>
                  </div>
                  <div className="mt-2 text-xs text-gray-700 space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span>Monday – Saturday</span>
                      <span className="text-[#0C1A2E]">
                        9:00 AM – 7:00 PM IST
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-500 font-medium">
                      <span>Sunday</span>
                      <span className="text-emerald-700 font-semibold">
                        WhatsApp On-Call
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* View Map Action */}
              <div className="mt-7">
                <a
                  href="https://maps.google.com/?q=Surat+Ring+Road+Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-white py-3 text-xs font-extrabold text-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E] hover:bg-[#0C1A2E] hover:text-white active:scale-[0.98] transition-all"
                >
                  <span>Open in Google Maps</span>
                  <HiArrowTopRightOnSquare className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <GetAppProvider>
      <Navbar />
      <ContactContent />
      <Footer />
      <GetAppModal />
    </GetAppProvider>
  );
}
