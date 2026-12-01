"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Zeroharges from "@/components/Zeroharges";
import Locations from "@/components/Locations";
import Metrics from "@/components/Metrics";
import Features from "@/components/Features";
import Tools from "@/components/Tools";
import BrokerageCalculator from "@/components/BrokerageCalculator";
import DealIn from "@/components/DealIn";
import Review from "@/components/Review";
import Faqs from "@/components/Faqs";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";

export default function Home() {
  React.useEffect(() => {
    document.title = "AI Jamin - Gujarat's #1 Land Marketplace";
  }, []);
  return (
    <GetAppProvider>
      <Navbar />
      <main>
        <Hero />
        <Zeroharges />
        <Locations />
        <Metrics />
        <Features />
        <Cta />
        <Tools />
        <BrokerageCalculator />
        <DealIn />
        <Review />
        <Faqs />
      </main>
      <Footer />
      <GetAppModal />
    </GetAppProvider>
  );
}
