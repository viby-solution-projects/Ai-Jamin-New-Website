"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const DEFAULT_FEE_CARDS = [
  {
    num: "₹0",
    title: "Joining Fee",
    rotateDir: "group-hover:rotate-6",
  },
  {
    num: "₹0",
    title: "Listing Fee",
    rotateDir: "group-hover:-rotate-6",
  },
  {
    num: "0%",
    title: "Commission / Brokerage",
    rotateDir: "group-hover:rotate-6",
  },
  {
    num: "₹0",
    title: "Subscription Charges",
    rotateDir: "group-hover:-rotate-6",
  },
];

export default function Zeroharges({ charges } = {}) {
  const sectionRef = useRef(null);
  const monumentRef = useRef(null);

  // Smooth mouse tilt & scroll parallax
  useEffect(() => {
    const section = sectionRef.current;
    const monument = monumentRef.current;

    if (!section || !monument) return;

    // Only apply mouse tilt on devices with mouse/pointer (not mobile touch)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const handleMouseMove = (e) => {
      if (!isFinePointer) return;
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const tiltX = -y * 16;
      const tiltY = x * 18;

      monument.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
      monument.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress =
          (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const translateY = ((progress - 0.5) * 20).toFixed(1);
        monument.style.transform = `translateY(${translateY}px)`;
      }
    };

    if (isFinePointer) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", handleMouseLeave);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (isFinePointer) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const feeItems = charges
    ? charges.map((c, i) => ({
        num: c.value || "0",
        title: c.label || "Fee",
        rotateDir:
          i % 2 === 0 ? "group-hover:rotate-6" : "group-hover:-rotate-6",
      }))
    : DEFAULT_FEE_CARDS;

  return (
    <section
      id="charges"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24 text-slate-900 scroll-mt-20 selection:bg-[#1d5ca9] selection:text-white"
    >
      <span
        id="zero-charges"
        className="absolute -top-20 block h-0 w-0 invisible"
      />

      {/* Ambient Depth Background */}
      <div
        className="absolute inset-0 pointer-events-none ambient-glow"
        style={{
          background:
            "radial-gradient(circle at 35% 45%, rgba(29, 92, 169, 0.08) 0%, rgba(29, 92, 169, 0) 70%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#1d5ca9 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-5xl mx-auto mb-10 sm:mb-14 lg:mb-20"
        >
          <h2 className="max-w-3xl mx-auto text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#0C1A2E]">
            Everything You Need.{" "}
            <span
              className="shimmer-text inline-block"
              style={{
                background:
                  "linear-gradient(135deg, #0f2747 0%, #1d5ca9 50%, #2f7ee0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "#1d5ca9",
              }}
            >
              Without Platform Fees.
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl text-slate-500 font-medium max-w-5xl mx-auto">
            Buying or selling land should not come with unnecessary platform
            charges. AI Jamin keeps its platform accessible without charging
            users for joining, listing land or using its services.
          </p>
        </motion.div>

        {/* Split 2-Column Hero Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Column 1: Monumental 3D Glassmorphic ZERO Anchor */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative select-none">
            <div
              ref={monumentRef}
              className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-square flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ willChange: "transform" }}
            >
              {/* Soft Dynamic Backdrop Glow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#1d5ca9]/20 via-[#3b82f6]/25 to-sky-200/40 blur-3xl opacity-80 pointer-events-none" />

              {/* Decorative Subtle Orbital Rings */}
              <div
                className="absolute inset-0 rounded-full border border-[#1d5ca9]/15 animate-spin pointer-events-none"
                style={{ animationDuration: "38s", borderStyle: "dashed" }}
              />
              <div className="absolute inset-6 sm:inset-8 rounded-full border border-sky-400/20 pointer-events-none" />

              {/* Sculptural 3D Floating Zero Torus */}
              <div className="sculpture-float relative w-64 h-64 sm:w-80 sm:h-80 md:w-92 md:h-92 flex items-center justify-center">
                {/* Giant 3D Torus Ring */}
                <div
                  className="relative w-full h-full rounded-full monument-torus-outer p-10 sm:p-14 md:p-16 flex items-center justify-center shadow-2xl transition-all duration-500"
                  style={{
                    background:
                      "conic-gradient(from 215deg at 50% 50%, #ffffff 0deg, #e5effd 45deg, #bed8fc 90deg, #6ea4e8 140deg, #1d5ca9 190deg, #3b82f6 240deg, #dbeafe 300deg, #ffffff 360deg)",
                    boxShadow:
                      "0 40px 90px -20px rgba(29, 92, 169, 0.38), 0 20px 40px -10px rgba(15, 39, 71, 0.18), inset 0 12px 24px rgba(255, 255, 255, 0.95), inset 0 -16px 28px rgba(12, 37, 72, 0.45)",
                  }}
                >
                  {/* Inner Glass Specular Arc Reflection */}
                  <div
                    className="absolute top-3 sm:top-4 left-6 sm:left-8 right-6 sm:right-8 h-20 sm:h-28 rounded-full glass-specular pointer-events-none opacity-80 blur-[1px]"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 65%)",
                    }}
                  />

                  {/* Inner Negative-Space Cutout with 3D Depth */}
                  <div
                    className="relative w-full h-full rounded-full monument-torus-inner flex flex-col items-center justify-center p-4 sm:p-6 text-center overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 45% 40%, #ffffff 0%, #f4f8ff 70%, #d8e8fc 100%)",
                      boxShadow:
                        "inset 6px 12px 24px rgba(15, 39, 71, 0.28), inset -6px -10px 18px rgba(255, 255, 255, 0.9), 0 8px 18px rgba(29, 92, 169, 0.12)",
                    }}
                  >
                    <span
                      className="font-num relative z-10 text-6xl sm:text-8xl md:text-9xl font-extrabold text-[#1d5ca9] tracking-tight leading-none"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      0
                    </span>
                  </div>

                  {/* Floating Accent Pill / Badge */}
                  <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 transform -translate-x-1/2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wider uppercase bg-[#1d5ca9] text-white shadow-xl shadow-[#1d5ca9]/35 border border-white/40 flex items-center gap-2 whitespace-nowrap z-20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Zero Hidden Fees
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: The 4 Clean Fee Items with Right-Side Gradient */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-3.5 w-full">
            {feeItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-fee-card relative overflow-hidden rounded-2xl sm:rounded-3xl py-2.5 px-4 sm:py-3 sm:px-5 lg:py-3.5 lg:px-6 flex items-center justify-between group cursor-default transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255, 255, 255, 0.98) 0%, rgba(250, 252, 255, 0.94) 55%, rgba(235, 243, 254, 0.85) 85%, rgba(214, 232, 253, 0.75) 100%)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(226, 238, 255, 0.95)",
                  boxShadow:
                    "0 18px 36px -12px rgba(29, 92, 169, 0.08), 0 6px 16px -6px rgba(15, 39, 71, 0.04), inset 0 1px 2px rgba(255, 255, 255, 0.95), inset 0 -1px 3px rgba(29, 92, 169, 0.05)",
                }}
              >
                {/* Right side subtle gradient accent wash */}
                <div className="absolute right-0 top-0 bottom-0 w-36 sm:w-52 bg-gradient-to-l from-[#1D5CA9]/15 via-[#3b82f6]/8 to-transparent pointer-events-none rounded-r-2xl sm:rounded-r-3xl transition-opacity duration-300 group-hover:from-[#1D5CA9]/25" />

                <div className="relative z-10 flex items-center gap-3.5 sm:gap-5">
                  {/* Micro 3D Zero Emblem */}
                  <div
                    className={`relative w-13 h-13 sm:w-14 sm:h-14 lg:w-15 lg:h-15 rounded-full micro-orb flex-shrink-0 flex items-center justify-center group-hover:scale-105 ${item.rotateDir} transition-all duration-300`}
                    style={{
                      background:
                        "radial-gradient(circle at 32% 28%, #ffffff 0%, #edf5ff 38%, #c5defd 72%, #1d5ca9 140%)",
                      boxShadow:
                        "inset -2px -3px 6px rgba(29, 92, 169, 0.35), inset 2px 3px 6px rgba(255, 255, 255, 1), 0 8px 16px -4px rgba(29, 92, 169, 0.28)",
                    }}
                  >
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full micro-orb-inner flex items-center justify-center bg-white"
                      style={{
                        boxShadow:
                          "inset 2px 3px 6px rgba(29, 92, 169, 0.22), inset -2px -2px 4px rgba(255, 255, 255, 0.95)",
                      }}
                    >
                      <span
                        className="font-num text-base sm:text-xl lg:text-2xl font-extrabold leading-none text-[#1d5ca9]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.num}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#1d5ca9] transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
