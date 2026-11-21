"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import {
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
import { checks, listings, districts, faqs, charges, reviews } from "./data";
import Hero from "@/components/Hero";
import Zeroharges from "@/components/Zeroharges";
import Features from "@/components/Features";
import Tools from "@/components/Tools";
import DealIn from "@/components/DealIn";
import Review from "@/components/Review";

const Check = () => (
  <HiCheckCircle className="h-5 w-5 shrink-0 text-primary drop-shadow-xs" />
);

// 4-point Sparkle Star with dark outline matching Review Card 3 design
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

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      {/* Dynamic Navbar: Image 1 style on Hero, Image 2 style after Hero */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Zero harges Section */}
        <Zeroharges />

        {/* Features Section  */}
        <Features />

        {/* Official Gujarat Land Portals & Tools Section */}
        <Tools />

        {/* "We Only Deal In" Section */}
        <DealIn />

        {/* view Section */}
        <Review />

        {/* FAQ Section */}
        <section
          id="faq"
          className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60 scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Heading & Subtitle */}
              <div className="lg:col-span-5">
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
                  FAQS
                </h2>

                {/* Left-aligned wireframe accent underline */}
                <div className="mt-2.5 flex flex-col items-start gap-1">
                  <div className="h-1 w-20 rounded-full bg-[#1D5CA9]" />
                  <div className="h-0.5 w-12 rounded-full bg-[#1D5CA9]/40" />
                </div>
              </div>

              {/* Right Column: Accordion Questions with Review Card 3 Neo-Brutalist Shadow Styling */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {faqs.map(([question, answer], index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={question}
                      className={`group relative flex flex-col justify-between rounded-[20px] sm:rounded-[24px] border-2 border-[#0C1A2E] bg-white transition-all duration-300 ease-out select-none ${
                        isOpen
                          ? "shadow-[6px_6px_0px_#1D5CA9] sm:shadow-[8px_8px_0px_#1D5CA9] -translate-y-1 z-10"
                          : "shadow-[5px_5px_0px_#0C1A2E] sm:shadow-[6px_6px_0px_#0C1A2E] hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1D5CA9]"
                      }`}
                    >
                      {/* 4-point Sparkle Accent matching Review Card 3 */}
                      <Sparkle className="absolute -bottom-2.5 -right-2.5 h-6 w-6 sm:h-7 sm:w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between p-5 text-left transition-colors sm:p-6 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base font-bold text-[#0C1A2E] sm:text-lg pr-4 group-hover:text-[#1D5CA9] transition-colors">
                          {question}
                        </span>
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0C1A2E] transition-all duration-300 shadow-[2px_2px_0px_#0C1A2E] ${
                            isOpen
                              ? "bg-[#1D5CA9] text-white rotate-45 scale-105"
                              : "bg-[#EBF3FC] text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white"
                          }`}
                        >
                          <HiPlus className="h-4 w-4" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t-2 border-[#0C1A2E]/10 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-gray-700 font-normal animate-hero-fade">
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
        <section
          id="sell"
          className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8 scroll-mt-10"
        >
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
