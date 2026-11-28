"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider, useGetApp } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import { DotMatrix } from "@/components/Decorative";
import {
  HiOutlineDocumentCheck,
  HiOutlineMapPin,
  HiOutlineScale,
  HiOutlineSparkles,
  HiArrowRight,
} from "react-icons/hi2";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from "@/components/Motion";

const STATS_DATA = [
  {
    value: "0%",
    numeric: 0,
    suffix: "%",
    label: "Brokerage",
    sub: "No brokerage or commission charged by AI Jamin.",
  },
  {
    value: "₹0",
    numeric: 0,
    suffix: "",
    label: "Joining Fee",
    sub: "No fee to join the platform.",
  },
  {
    value: "₹0",
    numeric: 0,
    suffix: "",
    label: "Listing Fee",
    sub: "No fee charged by AI Jamin to list land.",
  },
  {
    value: "2",
    numeric: 2,
    suffix: "",
    label: "Regions Covered",
    sub: "Focused on Surat and Navsari, Gujarat.",
  },
];

const PILLARS_DATA = [
  {
    icon: HiOutlineScale,
    title: "Zero Brokerage",
    desc: "Buying or selling land should not mean paying additional platform commission. AI Jamin does not charge brokerage, commission, joining fees, listing fees or subscription fees.",
  },
  {
    icon: HiOutlineDocumentCheck,
    title: "A Focus on Land",
    desc: "We focus exclusively on agricultural and non-agricultural land. This allows us to keep the platform relevant to people looking to buy or sell land, rather than covering unrelated property categories.",
  },
  {
    icon: HiOutlineMapPin,
    title: "Local Understanding",
    desc: "Our current focus is on Surat and Navsari. By concentrating on these regions, we aim to make the platform more relevant to local land buyers and sellers.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Useful Land Resources",
    desc: "We also bring together useful government land-related links and planning map resources, helping users find relevant information without having to search across multiple websites.",
  },
];

const COMMITMENTS_DATA = [
  {
    badge: "FOR FARMERS & LANDOWNERS",
    title: "Looking to Sell Your Land?",
    desc: "Selling land can be a significant decision, whether it is agricultural land you have owned for years or an NA plot you are looking to sell. AI Jamin is being developed to give landowners in Surat and Navsari a dedicated platform to present their land to people interested in buying. Our goal is to make it easier for sellers to reach potential buyers and explore land-selling opportunities without paying platform brokerage or commission.",
    btnText: "Sell Your Land",
  },
  {
    badge: "FOR LAND BUYERS",
    title: "Looking to Buy Land?",
    desc: "Finding land that meets your requirements starts with knowing where to look. AI Jamin is being developed to help buyers explore agricultural and non-agricultural land opportunities in Surat and Navsari. Whether you are looking for agricultural land or an NA plot, our platform aims to make discovering relevant opportunities and connecting with interested sellers easier.",
    btnText: "Explore Land Opportunities",
  },
];

function AboutContent() {
  const { openGetApp } = useGetApp();

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-24 sm:pt-32 pb-20 select-none">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <FadeIn
          direction="up"
          className="text-center max-w-3xl mx-auto relative"
        >
          <span className="inline-block rounded-full border border-[#0C1A2E]/15 bg-[#EBF3FC] px-3.5 sm:px-4 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1D5CA9]">
            ABOUT AI JAMIN
          </span>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0C1A2E] leading-tight">
            Making Land Buying and Selling Simpler
          </h1>

          <div className="mx-auto mt-4 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <div className="mt-6 text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed font-normal space-y-3">
            <p>
              AI Jamin is a land-focused platform created to make buying and
              selling agricultural and non-agricultural land more accessible in
              Surat and Navsari, Gujarat.
            </p>
            <p>
              We bring land buyers and sellers closer together through a
              straightforward platform built around local land opportunities,
              transparent communication and easy access to useful land-related
              information.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openGetApp()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-[#1D5CA9] px-6 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0px_#0C1A2E] hover:bg-[#154784] transition-colors cursor-pointer"
            >
              <span>Get the App</span>
              <HiArrowRight className="h-4 w-4" />
            </motion.button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0C1A2E] bg-white px-6 py-3 text-sm font-extrabold text-[#0C1A2E] shadow-[3px_3px_0px_#0C1A2E] hover:bg-gray-50 transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </FadeIn>

        {/* Stats Grid with Animated Counter */}
        <div className="mt-16 sm:mt-20">
          <FadeIn
            direction="up"
            className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
              A Better Approach to Land Transactions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
              AI Jamin is built around a simple idea: finding land opportunities
              should be easier, and using the platform should not come with
              unnecessary charges.
            </p>
          </FadeIn>

          <StaggerContainer
            staggerDelay={0.08}
            delayChildren={0.15}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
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
        </div>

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
                THE REASON BEHIND AI JAMIN
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
                Making Land Opportunities Easier to Access
              </h2>

              <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                Buying or selling land is an important decision. Finding the
                right opportunity, reaching interested buyers or sellers, and
                understanding the information related to a property can take
                time and effort.
              </p>

              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                AI Jamin was created to make this process more approachable. We
                are building a dedicated platform for agricultural and
                non-agricultural land, where buyers can explore opportunities
                and landowners can connect with people interested in buying
                land.
              </p>

              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                Our focus is on Surat and Navsari, where we aim to make local
                land opportunities easier to discover. Alongside buying and
                selling, we also provide access to useful government land
                resources to help people find relevant information more
                conveniently.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Core Pillars / Features */}
        <div className="mt-16 sm:mt-20">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto">
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0C1A2E]">
              Built on Simplicity, Local Focus and Transparency
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              AI Jamin is designed to keep land buying and selling
              straightforward. We focus on the things that matter to buyers and
              sellers, without unnecessary complexity or platform charges.
            </p>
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

        {/* Commitments / Buyers & Sellers */}
        <StaggerContainer
          staggerDelay={0.1}
          className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {COMMITMENTS_DATA.map((c, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between rounded-2xl border-2 border-[#0C1A2E] bg-gradient-to-br from-white to-[#F9FBFE] p-7 sm:p-8 shadow-[3px_3px_0px_#0C1A2E] hover:shadow-[5px_5px_0px_#1D5CA9] transition-shadow duration-200"
              >
                <div>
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

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openGetApp()}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1D5CA9] hover:underline cursor-pointer"
                  >
                    <span>{c.btnText}</span>
                    <HiArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Action CTA */}
        <FadeIn direction="up" delay={0.1} className="mt-16 sm:mt-20">
          <div className="rounded-3xl border-2 border-[#0C1A2E] bg-[#1D5CA9] p-8 sm:p-12 text-white shadow-[4px_4px_0px_#0C1A2E] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Your Next Land Opportunity Starts with AI Jamin
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed font-medium">
                Whether you are looking to buy land or sell your property, AI
                Jamin is being built to make the process simpler. Explore a
                platform focused on agricultural and non-agricultural land in
                Surat and Navsari, with no platform joining fee, listing fee,
                brokerage, commission or subscription charges.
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
                <span>Get the Mobile App</span>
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
                  <span>Contact Us</span>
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
