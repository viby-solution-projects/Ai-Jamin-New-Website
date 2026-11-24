"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider, useGetApp } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import {
  HiShieldCheck,
  HiCheckBadge,
  HiOutlineDocumentCheck,
  HiOutlineMapPin,
  HiOutlineScale,
  HiOutlineSparkles,
  HiArrowRight,
  HiOutlineBuildingOffice2,
  HiOutlineUserGroup,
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
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 14.5L2 12L9.5 9.5L12 2Z" />
  </svg>
);

// Dot Matrix Background Accent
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

function AboutContent() {
  const { openGetApp } = useGetApp();

  const stats = [
    {
      value: "0%",
      label: "Brokerage Charged",
      sub: "No commissions for buyers or sellers.",
    },
    {
      value: "100%",
      label: "Title Scrutiny",
      sub: "AnyRoR 7/12 & e-Dhara cross-checked.",
    },
    {
      value: "500+",
      label: "Verified Parcels",
      sub: "Agricultural farmlands & NA plots.",
    },
    {
      value: "4+",
      label: "Districts Covered",
      sub: "Surat, Navsari, Bharuch & Tapi.",
    },
  ];

  const pillars = [
    {
      icon: HiOutlineScale,
      title: "Zero Brokerage Guarantee",
      desc: "Traditional brokers charge 2% to 5% commission on land deals. AI Jamin is built on a strict 0% brokerage policy, saving lakhs of rupees directly for farmers and buyers.",
    },
    {
      icon: HiOutlineDocumentCheck,
      title: "100% Revenue Scrutiny",
      desc: "Every listing is cross-verified against official Gujarat Government land portals including AnyRoR, 7/12 extracts, 8A khata records, and Garvi registered deed data.",
    },
    {
      icon: HiOutlineMapPin,
      title: "On-Ground Demarcation",
      desc: "We don't rely solely on online claims. Our local field representatives physically visit parcels to verify road access, boundary markings, and TP/DP scheme alignments.",
    },
    {
      icon: HiOutlineSparkles,
      title: "AI-Powered Matching",
      desc: "Intelligent land discovery connects verified sellers directly with genuine buyers based on soil type, zone classifications, water access, and investment goals.",
    },
  ];

  const commitments = [
    {
      badge: "For Farmers & Landowners",
      title: "Sell directly at true market value without broker cuts.",
      desc: "No middlemen undervaluing your ancestral agricultural land. Reach verified buyers directly across Gujarat and keep 100% of your sale proceeds.",
    },
    {
      badge: "For Buyers & Investors",
      title: "Purchase with complete legal safety and clear land titles.",
      desc: "Get full clarity on tenure status (Old Tenure / New Tenure), encumbrance certificates, NA permissions, and exact road access before making any commitment.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-24 sm:pt-32 pb-20 select-none">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* ========================================================= */}
        {/* Hero Header: Classic Title matching AI Jamin Design       */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl mx-auto relative">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C1A2E] bg-white px-3.5 py-1 text-xs font-bold text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] mb-6">
            <Sparkle className="h-3.5 w-3.5" />
            <span>GUJARAT&apos;S DIRECT LAND REVOLUTION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0C1A2E] leading-tight">
            Direct, Transparent &amp;{" "}
            <span className="text-[#1D5CA9]">AI-Verified</span> Land Deals
          </h1>

          {/* Wireframe-style accent underline */}
          <div className="mx-auto mt-4 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-6 text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed font-normal">
            AI Jamin was founded to eliminate opaque broker syndicates, hidden
            commissions, and forged revenue records from land transactions in
            Gujarat. We bring technology and legal transparency directly into
            the hands of genuine landowners and buyers.
          </p>
        </div>

        {/* ========================================================= */}
        {/* Impact Numbers Grid: Neobrutalist Cards                   */}
        {/* ========================================================= */}
        <div className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-5 sm:p-6 shadow-[3px_3px_0px_#0C1A2E] transition-all hover:-translate-y-1 hover:shadow-[4.5px_4.5px_0px_#0C1A2E]"
            >
              <div className="font-mono text-3xl sm:text-4xl font-extrabold text-[#1D5CA9]">
                {s.value}
              </div>
              <div className="mt-2 text-sm sm:text-base font-extrabold text-[#0C1A2E]">
                {s.label}
              </div>
              <div className="mt-1 text-xs text-gray-500 leading-relaxed">
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* Our Purpose & Story Section                               */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-20 rounded-3xl border-2 border-[#0C1A2E] bg-white p-7 sm:p-10 lg:p-12 shadow-[4px_4px_0px_#0C1A2E] relative overflow-hidden">
          <DotMatrix
            rows={5}
            cols={5}
            className="absolute -top-4 -right-4 opacity-15 pointer-events-none"
          />

          <div className="max-w-3xl">
            <span className="text-xs font-extrabold tracking-wider text-[#1D5CA9] uppercase">
              The Gujarat Reality
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
              Why We Built AI Jamin
            </h2>

            <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
              In Gujarat, buying or selling land has historically been filled
              with uncertainty: middlemen charging 2% to 5% commissions, forged
              or outdated 7/12 papers, non-disclosed legal disputes, and
              confusion surrounding TP (Town Planning) and DP scheme reservations.
            </p>

            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              We created <strong className="text-[#0C1A2E]">AI Jamin</strong> to
              solve this once and for all. By combining Gujarat Revenue Portal
              integrations (AnyRoR, Garvi, e-Dhara) with AI-powered parcel
              demarcations and on-ground verification, we ensure every listing
              is 100% genuine and directly accessible with{" "}
              <strong className="text-[#1D5CA9]">zero brokerage</strong>.
            </p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* Core Pillars Grid: 4 Feature Blocks                       */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold tracking-wider text-[#1D5CA9] uppercase">
              Our Core Pillars
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
              Built On Integrity, Scrutiny &amp; Technology
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#0C1A2E] bg-white p-6 sm:p-7 shadow-[3px_3px_0px_#0C1A2E] transition-all hover:-translate-y-1 hover:shadow-[4.5px_4.5px_0px_#0C1A2E]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                    <Icon className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C1A2E]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* Two Commitments: Farmers vs Buyers                        */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {commitments.map((c, idx) => (
            <div
              key={idx}
              className="rounded-2xl border-2 border-[#0C1A2E] bg-gradient-to-br from-white to-[#F9FBFE] p-7 sm:p-8 shadow-[3px_3px_0px_#0C1A2E]"
            >
              <span className="inline-block rounded-full border border-[#1D5CA9] bg-[#EBF3FC] px-3 py-1 text-xs font-extrabold text-[#1D5CA9]">
                {c.badge}
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C1A2E] leading-snug">
                {c.title}
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* Bottom Action CTA                                         */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-20 rounded-3xl border-2 border-[#0C1A2E] bg-[#1D5CA9] p-8 sm:p-12 text-white shadow-[4px_4px_0px_#0C1A2E] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to explore verified Gujarat land?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed font-medium">
              Browse agricultural farmlands and NA residential/industrial
              parcels across Surat, Navsari, and South Gujarat with zero
              brokerage.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={() => openGetApp()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-white px-6 py-3 text-sm font-extrabold text-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E] hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
            >
              <span>Get Mobile App</span>
              <HiArrowRight className="h-4 w-4" />
            </button>

            <a
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-[#0C1A2E] px-6 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0px_#0C1A2E] hover:bg-black active:scale-95 transition-all"
            >
              <span>Contact Desk</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function AboutPage() {
  return (
    <GetAppProvider>
      <Navbar />
      <AboutContent />
      <Footer />
      <GetAppModal />
    </GetAppProvider>
  );
}
