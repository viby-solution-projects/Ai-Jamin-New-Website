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
import Footer from "@/components/Footer";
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

        {/*CTA Section */}
        <Cta />

        {/* Official Gujarat Land Portals & Tools Section */}
        <Tools />

        {/* "We Only Deal In" Section */}
        <DealIn />

        {/* view Section */}
        <Review />

        {/* FAQ Section */}
        <Faqs />
      </main>

      {/* Footer section */}
      <Footer />

      {/* Get App Modal Card with Dynamic QR Code and Store Badges */}
      <GetAppModal />
    </GetAppProvider>
  );
}
