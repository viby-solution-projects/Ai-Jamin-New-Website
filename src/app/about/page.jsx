"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider, useGetApp } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import { Sparkle, DotMatrix } from "@/components/Decorative";
import {
  HiOutlineDocumentCheck,
  HiOutlineMapPin,
  HiOutlineScale,
  HiOutlineSparkles,
  HiArrowRight,
} from "react-icons/hi2";
import {
  FadeIn,
  Floating,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from "@/components/Motion";

const STATS_DATA = [
  {
    value: "0%",
    numeric: 0,
    suffix: "%",
    label: "Brokerage Charged",
    sub: "No commissions for buyers or sellers.",
  },
  {
    value: "100%",
    numeric: 100,
    suffix: "%",
    label: "Title Scrutiny",
    sub: "AnyRoR 7/12 & e-Dhara cross-checked.",
  },
  {
    value: "500+",
    numeric: 500,
    suffix: "+",
    label: "Verified Parcels",
    sub: "Agricultural farmlands & NA plots.",
  },
  {
    value: "4+",
    numeric: 4,
    suffix: "+",
    label: "Districts Covered",
    sub: "Surat, Navsari, Bharuch & Tapi.",
  },
];

const PILLARS_DATA = [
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

const COMMITMENTS_DATA = [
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

function AboutContent() {
  const { openGetApp } = useGetApp();

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-24 sm:pt-32 pb-20 select-none">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto relative">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C1A2E] bg-white px-3.5 py-1 text-xs font-bold text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] mb-6">
            <Floating distance={3} duration={2.5}>
              <Sparkle className="h-3.5 w-3.5" />
            </Floating>
            <span>GUJARAT&apos;S DIRECT LAND REVOLUTION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0C1A2E] leading-tight">
            Direct, Transparent &amp;{" "}
            <span className="text-[#1D5CA9]">AI-Verified</span> Land Deals
          </h1>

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
        </FadeIn>

        {/* Stats Grid with Animated Counter */}
        <StaggerContainer
          staggerDelay={0.08}
          delayChildren={0.15}
          className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {STATS_DATA.map((s, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl border-2 border-[#0C1A2E] bg-white p-5 sm:p-6 shadow-[3px_3px_0px_#0C1A2E] hover:shadow-[5px_5px_0px_#1D5CA9] transition-shadow duration-200"
              >
                <div className="font-mono text-3xl sm:text-4xl font-extrabold text-[#1D5CA9]">
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="mt-2 text-sm sm:text-base font-extrabold text-[#0C1A2E]">
                  {s.label}
                </div>
                <div className="mt-1 text-xs text-gray-500 leading-relaxed">
                  {s.sub}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Mission Story Section */}
        <FadeIn direction="up" delay={0.1} className="mt-16 sm:mt-20">
          <div className="rounded-3xl border-2 border-[#0C1A2E] bg-white p-7 sm:p-10 lg:p-12 shadow-[4px_4px_0px_#0C1A2E] relative overflow-hidden">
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
                confusion surrounding TP (Town Planning) and DP scheme
                reservations.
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
        </FadeIn>

        {/* Core Pillars */}
        <div className="mt-16 sm:mt-20">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold tracking-wider text-[#1D5CA9] uppercase">
              Our Core Pillars
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
              Built On Integrity, Scrutiny &amp; Technology
            </h2>
          </FadeIn>

          <StaggerContainer
            staggerDelay={0.09}
            delayChildren={0.12}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          >
            {PILLARS_DATA.map((p, idx) => {
              const Icon = p.icon;
              return (
                <StaggerItem key={idx}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="h-full rounded-2xl border-2 border-[#0C1A2E] bg-white p-6 sm:p-7 shadow-[3px_3px_0px_#0C1A2E] hover:shadow-[5px_5px_0px_#1D5CA9] transition-shadow duration-200"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: 3 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-[#EBF3FC] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]"
                    >
                      <Icon className="h-6 w-6 stroke-[2]" />
                    </motion.div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0C1A2E]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Commitments */}
        <StaggerContainer
          staggerDelay={0.1}
          className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {COMMITMENTS_DATA.map((c, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-full rounded-2xl border-2 border-[#0C1A2E] bg-gradient-to-br from-white to-[#F9FBFE] p-7 sm:p-8 shadow-[3px_3px_0px_#0C1A2E] hover:shadow-[5px_5px_0px_#1D5CA9] transition-shadow duration-200"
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
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Action CTA */}
        <FadeIn direction="up" delay={0.1} className="mt-16 sm:mt-20">
          <div className="rounded-3xl border-2 border-[#0C1A2E] bg-[#1D5CA9] p-8 sm:p-12 text-white shadow-[4px_4px_0px_#0C1A2E] flex flex-col md:flex-row items-center justify-between gap-8">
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
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => openGetApp()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-white px-6 py-3 text-sm font-extrabold text-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E] hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>Get Mobile App</span>
                <HiArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-[#0C1A2E] px-6 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0px_#0C1A2E] hover:bg-black transition-colors"
                >
                  <span>Contact Desk</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </FadeIn>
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
