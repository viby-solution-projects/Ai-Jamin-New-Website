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
import Faqs from "@/components/Faqs";
import Cta from "@/components/Cta";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";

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
    <GetAppProvider>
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
        <Faqs />

        {/*CTA Section */}
        <Cta />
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
                    src="/logo-nav-blue.png"
                    onError={(e) => {
                      e.currentTarget.src = "/Logo-blue.png";
                    }}
                    alt="AI Jamin Logo"
                    className="h-8 sm:h-9 md:h-8 w-auto object-contain transition-transform group-hover:scale-105"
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

      {/* Get App Modal Card with Dynamic QR Code and Store Badges */}
      <GetAppModal />
    </GetAppProvider>
  );
}
