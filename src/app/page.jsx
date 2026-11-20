"use client";

import React, { useState, useEffect } from "react";
import {
  HiBars3,
  HiXMark,
  HiChevronDown,
  HiCheck,
  HiCheckCircle,
  HiArrowRight,
  HiOutlineDocumentText,
  HiOutlineCalculator,
  HiOutlineMap,
  HiOutlineMapPin,
  HiPlus,
  HiShieldCheck,
  HiSparkles,
} from "react-icons/hi2";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaStar,
} from "react-icons/fa6";
import {
  nav,
  checks,
  listings,
  districts,
  faqs,
  charges,
  reviews,
} from "./data";

const Check = () => (
  <HiCheckCircle className="h-5 w-5 shrink-0 text-primary drop-shadow-xs" />
);

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar section */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-md border-b transition-all duration-300 ${
          scrolled
            ? "bg-black/30 border-white/15 shadow-lg shadow-black/25"
            : "bg-black/30 border-white/10 shadow-sm"
        }`}
      >
        <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-3">
            <img
              src="/logo.png"
              alt="AI Jamin Logo"
              className="h-11 sm:h-13 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)] transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation Links (Clean transparent style) */}
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a
                key={h}
                href={h}
                className="text-sm font-semibold text-white/90 drop-shadow-sm transition-all hover:scale-105 hover:text-white"
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Right Action: List Your Land (No login / sign-in) */}
          <div className="flex items-center gap-3">
            <a
              href="#sell"
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-secondary shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:bg-primary-dark active:scale-95"
            >
              Get App
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <HiXMark className="h-6 w-6" />
              ) : (
                <HiBars3 className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="mx-5 mt-2 rounded-2xl border border-white/15 bg-black/85 p-5 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-4 text-center">
              {nav.map(([l, h]) => (
                <a
                  key={h}
                  href={h}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-white/90 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-10 pb-16 text-center sm:px-8 md:pt-32 md:pb-24">
          {/* Background Video Layer: High Visibility & Clarity */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src="/hero_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Subtle, clear cinematic scrim so the video is vividly visible */}
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/75" />
          </div>

          {/* Hero Foreground Content */}
          <div className="relative z-28  mx-auto flex w-full max-w-4xl flex-col items-center">
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
              <HiSparkles className="h-3.5 w-3.5 text-primary" />
              Gujarat&apos;s #1 Verified Land Platform
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-xl sm:text-6xl lg:text-7xl">
              Land in Gujarat, <br className="hidden sm:inline" />
              checked before you visit.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-white/95 drop-shadow-md sm:text-lg lg:text-xl">
              Buy &amp; sell agricultural and non-agricultural land across
              Surat, Navsari, Bharuch and Gujarat. Every verified parcel has its
              7/12 records checked and its boundaries visited.
            </p>

            {/* Key Trust Checkmarks */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/95 drop-shadow">
              <div className="flex items-center gap-2">
                <Check />
                <span>7/12 &amp; 8A Records Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Check />
                <span>Physical Plot Site Visit</span>
              </div>
              <div className="flex items-center gap-2">
                <Check />
                <span>Zero Title Disputes</span>
              </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="mt-10 flex justify-center">
              <a
                href="#charges"
                className="group flex flex-col items-center gap-1.5 text-xs font-semibold text-white/80 transition hover:text-white"
              >
                <span className="text-[10px] tracking-widest uppercase">
                  Explore Listings
                </span>
                <HiChevronDown className="h-4 w-4 animate-bounce text-white" />
              </a>
            </div>
          </div>
        </section>

        {/* Zero Charges Section */}
        <section
          id="charges"
          className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 scroll-mt-6"
        >
          <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center overflow-hidden rounded-3xl border border-white/20 bg-linear-to-br from-[#246BC2] via-[#1D5CA9] to-[#0D2D56] px-6 py-10 shadow-2xl shadow-[#1D5CA9]/30 sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            {/* Decorative ambient background glows */}
            <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-112.5 w-112.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-6xl">
              {/* Top: Section Header */}
              <div className="relative text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-0.5 text-xs font-semibold text-white shadow-xs backdrop-blur-md">
                  <HiShieldCheck className="h-4 w-4 text-white" />
                  Zero Hidden Charges • 100% Direct Deals
                </div>

                <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-3xl xl:text-4xl">
                  Everything you earn,{" "}
                  <span className="text-white drop-shadow-sm">stays yours</span>
                </h2>
              </div>

              {/* Main Grid: On mobile Image is on top (order-1), Cards below (order-2); On desktop Cards on left (lg:order-1), Image on right (lg:order-2) */}
              <div className="relative mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                {/* 3D Graphic: Mobile View me UPER (order-1), Desktop par RIGHT (lg:order-2, 5 Cols) */}
                <div className="order-1 lg:order-2 relative flex items-center justify-center lg:col-span-5">
                  <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-cyan-400/25 blur-3xl sm:h-64 sm:w-64" />
                  <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-white/20 blur-2xl sm:h-44 sm:w-44" />

                  {/* Grounded drop-shadow base underneath the 3D graphic */}
                  <div className="pointer-events-none absolute bottom-1 h-5 w-36 rounded-full bg-black/45 blur-md sm:w-48" />

                  <img
                    src="/zerobg.png"
                    alt="0% charges"
                    className="relative max-h-45 sm:max-h-55 lg:max-h-65 xl:max-h-70 w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] transition-all duration-500 hover:scale-105"
                  />
                </div>

                {/* 4 Focused Metric Cards: Mobile View me NICHE (order-2), Desktop par LEFT (lg:order-1, 7 Cols) */}
                <div className="order-2 lg:order-1 grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
                  {charges.map((item) => (
                    <div
                      key={item.label}
                      className="group relative flex flex-col justify-center overflow-hidden rounded-2xl sm:rounded-3xl border border-white/95 bg-white p-5 sm:p-6 lg:py-6 lg:px-7 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.12),0_4px_10px_-2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:border-cyan-200 hover:shadow-2xl hover:shadow-[#0D2D56]/25"
                    >
                      {/* Top-right soft gradient accent with hover bloom */}
                      <div className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-linear-to-br from-sky-200/70 via-cyan-200/40 to-transparent blur-md opacity-80 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                      <div className="relative">
                        {/* Big Bold Number with interactive hover pulse */}
                        <span className="block text-3xl font-black tracking-tight text-[#1D5CA9] transition-all duration-300 group-hover:scale-105 group-hover:text-[#134682] sm:text-4xl lg:text-5xl">
                          {item.value}
                        </span>

                        {/* Label Title */}
                        <h3 className="mt-1 text-sm font-bold tracking-tight text-gray-900 transition-colors group-hover:text-[#1D5CA9] sm:text-base lg:text-lg">
                          {item.label}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section  */}
        <section
          id="features"
          className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60"
        >
          <div className="mx-auto max-w-7xl">
            {/* Section Header */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                Features
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Features
              </h2>

              {/* Wireframe-style accent underline */}
              <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
                <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
                <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
              </div>

              <p className="mt-3 text-base font-medium text-gray-600 sm:text-lg">
                Verified land marketplace, official TP maps, Jantri rates, and
                guides across Gujarat.
              </p>
            </div>

            {/* Asymmetric Bento Grid: Row 1 (Wide + Narrow), Row 2 (Narrow + Wide) */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Feature 1 (Wide: 7 Cols) - Land Marketplace */}
              <div className="group relative flex min-h-[195px] sm:min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.06] p-5 sm:p-6 lg:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D5CA9]/40 hover:shadow-lg md:col-span-7">
                {/* Right-side gradient entering on hover */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/70 via-blue-50/25 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-linear-to-l from-[#1D5CA9]/15 via-sky-300/25 to-transparent blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                {/* Top Label */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    01 • Marketplace
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    Surat &amp; Navsari
                  </span>
                </div>

                {/* Content: Main Points */}
                <div className="relative z-10 mt-3 sm:mt-4">
                  <h3 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl transition-colors group-hover:text-primary">
                    Land Marketplace (Agricultural &amp; NA)
                  </h3>
                  <div className="mt-1.5 h-1 w-10 rounded-full bg-primary transition-all duration-300 group-hover:w-16" />

                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Buy &amp; sell verified agricultural and NA land
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Surat, Navsari &amp; Gujarat verified parcels
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Direct buyer-seller deals with 0% brokerage
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature 2 (Narrow: 5 Cols) - Jantri Rates */}
              <div className="group relative flex min-h-[195px] sm:min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.06] p-5 sm:p-6 lg:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D5CA9]/40 hover:shadow-lg md:col-span-5">
                {/* Right-side gradient entering on hover (Unified blue like Card 1) */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/70 via-blue-50/25 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-linear-to-l from-[#1D5CA9]/15 via-sky-300/25 to-transparent blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                {/* Top Label */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    02 • Govt. Valuation
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    Garvi Gujarat
                  </span>
                </div>

                {/* Content: Main Points */}
                <div className="relative z-10 mt-3 sm:mt-4">
                  <h3 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl transition-colors group-hover:text-primary">
                    Jantri Rates
                  </h3>
                  <div className="mt-1.5 h-1 w-10 rounded-full bg-primary transition-all duration-300 group-hover:w-16" />

                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Gujarat govt minimum land valuation rates
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Accurate base for 4.9% stamp duty calculation
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Real benchmark rates before making offers
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature 3 (Narrow: 5 Cols) - DP Maps & Land Guides */}
              <div className="group relative flex min-h-[195px] sm:min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.06] p-5 sm:p-6 lg:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D5CA9]/40 hover:shadow-lg md:col-span-5">
                {/* Right-side gradient entering on hover (Unified blue like Card 1) */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/70 via-blue-50/25 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-linear-to-l from-[#1D5CA9]/15 via-sky-300/25 to-transparent blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                {/* Top Label */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    03 • Development Plans
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    DP Directory
                  </span>
                </div>

                {/* Content: Main Points */}
                <div className="relative z-10 mt-3 sm:mt-4">
                  <h3 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl transition-colors group-hover:text-primary">
                    DP Maps &amp; Land Guides
                  </h3>
                  <div className="mt-1.5 h-1 w-10 rounded-full bg-primary transition-all duration-300 group-hover:w-16" />

                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Directory of Development Plan (DP) maps
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Educational guides on buying &amp; selling land
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Farmer (Khedut) rules &amp; title verification
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature 4 (Wide: 7 Cols) - Official TP Maps */}
              <div className="group relative flex min-h-[195px] sm:min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-linear-to-br from-white via-white to-[#1D5CA9]/[0.06] p-5 sm:p-6 lg:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D5CA9]/40 hover:shadow-lg md:col-span-7">
                {/* Right-side gradient entering on hover (Unified blue like Card 1) */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-3/4 bg-linear-to-l from-sky-100/70 via-blue-50/25 to-transparent opacity-0 translate-x-8 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-linear-to-l from-[#1D5CA9]/15 via-sky-300/25 to-transparent blur-2xl opacity-0 transition-all duration-500 ease-out group-hover:scale-125 group-hover:opacity-100" />

                {/* Top Label */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    04 • Town Planning
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    SMC &amp; SUDA
                  </span>
                </div>

                {/* Content: Main Points */}
                <div className="relative z-10 mt-3 sm:mt-4">
                  <h3 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl transition-colors group-hover:text-primary">
                    Official TP Maps (SMC &amp; SUDA)
                  </h3>
                  <div className="mt-1.5 h-1 w-10 rounded-full bg-primary transition-all duration-300 group-hover:w-16" />

                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Official TP Scheme maps from SMC &amp; SUDA
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Schemes by stage: Final &amp; Preliminary
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HiCheck className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate whitespace-nowrap">
                        Direct access to Map, B-Form &amp; F-Form
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Gujarat Land Portals & Tools Section */}
        <section
          id="tools"
          className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60"
        >
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                Official Portals &amp; Land Tools
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Gujarat Land Records &amp; Tools
              </h2>

              <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
                <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
                <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
              </div>

              <p className="mt-4 text-base text-gray-600 sm:text-lg">
                Directly check AnyRoR 7/12 records, government Jantri
                valuations, TP scheme maps, and calculate land measurements.
              </p>
            </div>

            {/* 4 Official Portals & Services Cards */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Tool 1: AnyRoR 7/12 */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <HiOutlineDocumentText className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    Govt. of Gujarat
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-primary">
                    AnyRoR 7/12 &amp; 8A
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Check rural and urban land records, Survey / Block numbers,
                    owner khata details, and mutation status.
                  </p>
                </div>
                <a
                  href="https://anyror.gujarat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                >
                  <span>Open AnyRoR Portal</span>
                  <HiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Tool 2: Jantri Rates */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <HiOutlineCalculator className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    Garvi Gujarat
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-primary">
                    Jantri Rate Valuation
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Official Annual Statement of Rates (ASR) to calculate land
                    benchmark prices and 4.9% stamp duty.
                  </p>
                </div>
                <a
                  href="https://garvi.gujarat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                >
                  <span>Check Jantri Rates</span>
                  <HiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Tool 3: TP & DP Maps */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <HiOutlineMap className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    SUDA / SMC Maps
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-primary">
                    TP &amp; DP Scheme Maps
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Town Planning schemes, Final Plot (FP) numbers, and
                    Development Plan road alignments across Surat &amp; Gujarat.
                  </p>
                </div>
                <a
                  href="#districts"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                >
                  <span>Explore TP Directory</span>
                  <HiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Tool 4: Bhu-Naksha */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <HiOutlineMapPin className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    Cadastral Village Maps
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-primary">
                    Bhu-Naksha Maps
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Digitized village revenue maps showing exact boundary
                    coordinates and adjacent agricultural plots.
                  </p>
                </div>
                <a
                  href="https://anyror.gujarat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                >
                  <span>View Bhu-Naksha</span>
                  <HiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* "We Only Deal In" Section */}
        <section
          id="categories"
          className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60"
        >
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                Our Specialization
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                We only deal in
              </h2>

              <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
                <div className="h-1 w-24 rounded-full bg-primary" />
                <div className="h-0.5 w-14 rounded-full bg-primary/40" />
              </div>

              <p className="mt-4 text-base text-gray-600 sm:text-lg">
                Strictly verified land categories across Gujarat. No unclear
                titles, no fake listings.
              </p>
            </div>

            {/* Comparison Cards (Matching wireframe) */}
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
              {/* Card 1: Agricultural Land */}
              <div className="relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-7 sm:p-9 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
                <div>
                  {/* Category Title & Subtitle */}
                  <h3 className="text-2xl font-black text-gray-900">
                    Agricultural Land
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    Farmland &amp; agriculture
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-gray-500">
                    For farming, organic cultivation, canal-touch fields, and
                    long-term agricultural landholding in Gujarat.
                  </p>

                  {/* Checklist */}
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                      What&apos;s verified &amp; included:
                    </h4>
                    <ul className="mt-4 space-y-3 text-xs sm:text-sm text-gray-600">
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          Verified 7/12 &amp; 8A village revenue records
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          Farmer (Khedut) eligibility &amp; title confirmation
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          Physical boundary survey &amp; pillar marking
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>Canal &amp; borewell water access confirmed</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>Direct negotiation with authentic landowner</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card 2: Non-Agricultural Land (Featured Card matching middle card in wireframe) */}
              <div className="relative flex flex-col justify-between rounded-3xl border-2 border-primary/40 bg-linear-to-b from-[#1D5CA9]/[0.08] via-white to-[#1D5CA9]/[0.05] p-7 sm:p-9 shadow-lg shadow-[#1D5CA9]/15 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-2xl hover:shadow-[#1D5CA9]/20">
                {/* Popular Badge */}
                <div className="absolute -top-3.5 right-8 rounded-full bg-primary px-3.5 py-0.5 text-xs font-bold text-white shadow-sm">
                  Investment Focus
                </div>

                <div>
                  {/* Category Title & Subtitle */}
                  <h3 className="text-2xl font-black text-gray-900">
                    Non-Agricultural Land
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    NA plots &amp; investment
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-gray-500">
                    Residential plots, commercial highway frontage, and
                    industrial land with sanctioned NA permissions.
                  </p>

                  {/* Checklist */}
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                      What&apos;s verified &amp; included:
                    </h4>
                    <ul className="mt-4 space-y-3 text-xs sm:text-sm text-gray-600">
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>Sanctioned NA Order ready for construction</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          100% Title clearance &amp; zero encumbrance
                          certificate
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          30ft to 60ft wide road approach physically confirmed
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>SUDA / SMC / Urban authority zoning clear</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <HiCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          Full Sub-Registrar registration &amp; legal assistance
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* view Section */}
        <section
          id="reviews"
          className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60"
        >
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                Testimonials
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Review
              </h2>

              {/* Wireframe-style accent underline */}
              <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
                <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
                <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
              </div>

              <p className="mt-4 text-base text-gray-600 sm:text-lg">
                Let happy users convince the rest. Build trust and confidence
                through real experiences across Gujarat.
              </p>
            </div>

            {/* Reviews Grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((rev) => (
                <div
                  key={rev.name}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.04] via-white to-[#1D5CA9]/[0.07] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10"
                >
                  <div>
                    {/* 5 Stars Rating */}
                    <div className="flex items-center gap-1 text-primary">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="h-4 w-4" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="mt-4 text-sm leading-relaxed text-gray-700">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  {/* Reviewer Profile */}
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {rev.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-gray-900">
                        {rev.name}
                      </h3>
                      <p className="truncate text-xs text-gray-500">
                        {rev.role} • {rev.place}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Heading & Subtitle */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                  Got Questions?
                </div>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  FAQ
                </h2>

                {/* Left-aligned wireframe accent underline */}
                <div className="mt-2.5 flex flex-col items-start gap-1">
                  <div className="h-1 w-20 rounded-full bg-[#1D5CA9]" />
                  <div className="h-0.5 w-12 rounded-full bg-[#1D5CA9]/40" />
                </div>

                <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                  Confidently move forward with smart answers. Address common
                  doubts or objections and reduce friction before buying or
                  selling land.
                </p>
              </div>

              {/* Right Column: Accordion Questions */}
              <div className="lg:col-span-7 flex flex-col gap-3.5">
                {faqs.map(([question, answer], index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={question}
                      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:border-primary/40"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between p-5 text-left transition-colors sm:p-6"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base font-bold text-gray-900 sm:text-lg pr-4">
                          {question}
                        </span>
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                            isOpen
                              ? "bg-primary text-white rotate-45"
                              : "bg-slate-100 text-gray-600 hover:bg-slate-200"
                          }`}
                        >
                          <HiPlus className="h-4 w-4" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 px-5 pb-5 pt-3 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-gray-600">
                          {answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/*CTA Section */}
        <section id="cta" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] border border-white/20 bg-linear-to-br from-[#246BC2] via-[#1D5CA9] to-[#0D2D56] px-6 py-10 shadow-2xl shadow-[#1D5CA9]/30 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
              {/* Background ambient lighting */}
              <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-cyan-400/25 blur-3xl" />

              <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Left: CTA Content */}
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold text-white shadow-xs backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    Gujarat&apos;s Trusted Land Marketplace
                  </div>

                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Ready to Buy or Sell Verified Land?
                  </h2>

                  {/* Wireframe-style underline */}
                  <div className="mt-3 h-1 w-20 rounded-full bg-white/80" />

                  <p className="mt-4 text-base text-white/90 leading-relaxed sm:text-lg max-w-xl">
                    A final push for users who scrolled the entire page. Zero
                    hidden charges, 100% verified 7/12 records, and direct deals
                    with genuine landowners.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#listings"
                      className="rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/30 transition-all hover:scale-105 hover:bg-gray-900 active:scale-95"
                    >
                      Get Started Now
                    </a>
                    <a
                      href="#sell"
                      className="rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
                    >
                      List Your Land Free
                    </a>
                  </div>
                </div>

                {/* Right: Wireframe-style Arch/Cutout Mockup */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-sm rounded-3xl border border-white/30 bg-white/15 p-6 shadow-2xl backdrop-blur-xl">
                    {/* Top Pill */}
                    <div className="flex items-center justify-between border-b border-white/15 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-white animate-pulse" />
                        <span className="text-xs font-bold text-white">
                          Live Platform Stats
                        </span>
                      </div>
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Gujarat
                      </span>
                    </div>

                    {/* Highlights */}
                    <div className="mt-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
                        <span className="text-xs text-white/80">
                          Brokerage Saved:
                        </span>
                        <span className="text-sm font-black text-white">
                          ₹2.4+ Crore
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
                        <span className="text-xs text-white/80">
                          AnyRoR Records Checked:
                        </span>
                        <span className="text-sm font-black text-white">
                          100% Verified
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
                        <span className="text-xs text-white/80">
                          Direct Landowner Deals:
                        </span>
                        <span className="text-sm font-black text-white">
                          Zero Middlemen
                        </span>
                      </div>
                    </div>

                    {/* Bottom verification stamp */}
                    <div className="mt-5 rounded-2xl bg-black/30 p-3.5 text-center border border-white/10">
                      <p className="text-xs font-bold text-white">
                        Start your direct land search today
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/70">
                        Surat • Navsari • Bharuch • Tapi
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer section */}
      <footer className="border-t border-slate-200 bg-white text-gray-900">
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Brand Column (Logo, Tagline, Newsletter/Contact Input) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Logo */}
                <a href="#" className="group inline-flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt="AI Jamin Logo"
                    className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                </a>

                {/* Tagline / Subtitle */}
                <p className="mt-2 text-xs font-bold text-primary tracking-wide uppercase">
                  Gujarat&apos;s Land Marketplace
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
                  Buy and sell verified agricultural &amp; NA land with zero
                  brokerage across Surat, Navsari &amp; Gujarat.
                </p>
              </div>
            </div>

            {/* Right Links Columns: Essential Links, Social Media, Legal */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              {/* Column 1: Essential Links */}
              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Essential Links
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="#about"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#features"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#charges"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Pricing (0 Charges)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#verify"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      How We Verify
                    </a>
                  </li>
                  <li>
                    <a
                      href="#listings"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Demo Listings
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 2: Social Media */}
              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Social Media
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                    >
                      <FaInstagram className="h-4 w-4 text-primary" />
                      <span>Instagram</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                    >
                      <FaFacebookF className="h-4 w-4 text-primary" />
                      <span>Facebook</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                    >
                      <FaXTwitter className="h-4 w-4 text-primary" />
                      <span>Twitter (X)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://whatsapp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                    >
                      <FaWhatsapp className="h-4 w-4 text-primary" />
                      <span>WhatsApp Community</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Legal */}
              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Legal
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="#terms"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Terms &amp; Condition
                    </a>
                  </li>
                  <li>
                    <a
                      href="#privacy"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cookies"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Cookie Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#disclaimer"
                      className="text-gray-600 transition-colors hover:text-primary"
                    >
                      Revenue Disclaimer
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Location */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-gray-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} AI Jamin Technologies. All rights
              reserved.
            </p>
            <p className="flex items-center gap-2">
              <span>Made with trust in Gujarat</span>
              <span>•</span>
              <span>Surat | Navsari | Bharuch</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
