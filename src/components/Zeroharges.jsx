"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const DEFAULT_FEE_CARDS = [
  {
    num: "0",
    title: "Platform Fee",
    desc: "Unlimited access, zero infrastructure charges",
    badge: "100% FREE",
    rotateDir: "group-hover:rotate-6",
  },
  {
    num: "0",
    title: "Joining Fee",
    desc: "Instant onboarding without initiation barriers",
    badge: "FOREVER",
    rotateDir: "group-hover:-rotate-6",
  },
  {
    num: "0%",
    title: "Commission",
    desc: "Keep 100% of what you earn, zero cut taken",
    badge: "0% CUT",
    rotateDir: "group-hover:rotate-6",
  },
  {
    num: "₹0",
    title: "Subscription",
    desc: "No recurring bills, tier locks, or hidden renewals",
    badge: "NO BILLS",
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
        desc: c.description || "",
        badge: c.tag || "FREE",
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#0C1A2E]">
            Everything completely{" "}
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
              at ZERO
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl text-slate-500 font-medium max-w-2xl mx-auto">
            Pure transparency. No hidden catches, just absolute zero across
            every stage.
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
                    {/* Subtle Watermark 0 */}
                    <span
                      className="font-num text-7xl sm:text-8xl md:text-9xl font-black text-[#1d5ca9]/10 select-none absolute"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      0
                    </span>
                    <span
                      className="font-num relative z-10 text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#1d5ca9] tracking-tight"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      0.00
                    </span>
                    <span className="relative z-10 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-widest text-[#1d5ca9]/70 mt-0.5 sm:mt-1">
                      Universal
                    </span>
                  </div>

                  {/* Floating Accent Pill / Badge */}
                  <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 transform -translate-x-1/2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wider uppercase bg-[#1d5ca9] text-white shadow-xl shadow-[#1d5ca9]/35 border border-white/40 flex items-center gap-2 whitespace-nowrap z-20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Zero Hidden Fees
                  </div>

                  {/* Orbiting Micro Capsule Badge */}
                  <div className="absolute -top-2 right-2 sm:right-4 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md text-[#1d5ca9] shadow-md border border-[#1d5ca9]/20 hidden sm:flex items-center gap-1.5 z-20">
                    <svg
                      className="w-3.5 h-3.5 text-[#1d5ca9]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        clipRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        fillRule="evenodd"
                      />
                    </svg>
                    Touchpoint Free
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal caption below 3D hero */}
            <p className="mt-6 text-xs sm:text-sm text-slate-500 font-semibold tracking-wide text-center flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1d5ca9]" />
              Zero at every touchpoint across the ecosystem
            </p>
          </div>

          {/* Column 2: The 4 Fee Items */}
          <div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4.5 w-full">
            {feeItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-fee-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-7 flex items-center justify-between group cursor-default transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 250, 255, 0.88) 100%)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(226, 238, 255, 0.95)",
                  boxShadow:
                    "0 18px 36px -12px rgba(29, 92, 169, 0.08), 0 6px 16px -6px rgba(15, 39, 71, 0.04), inset 0 1px 2px rgba(255, 255, 255, 0.95), inset 0 -1px 3px rgba(29, 92, 169, 0.05)",
                }}
              >
                <div className="flex items-center gap-3.5 sm:gap-5">
                  {/* Micro 3D Zero Emblem */}
                  <div
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full micro-orb flex-shrink-0 flex items-center justify-center group-hover:scale-105 ${item.rotateDir} transition-all duration-300`}
                    style={{
                      background:
                        "radial-gradient(circle at 32% 28%, #ffffff 0%, #edf5ff 38%, #c5defd 72%, #1d5ca9 140%)",
                      boxShadow:
                        "inset -3px -4px 8px rgba(29, 92, 169, 0.4), inset 3px 4px 8px rgba(255, 255, 255, 1), 0 10px 20px -5px rgba(29, 92, 169, 0.3)",
                    }}
                  >
                    <div
                      className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full micro-orb-inner flex items-center justify-center bg-white"
                      style={{
                        boxShadow:
                          "inset 2px 3px 6px rgba(29, 92, 169, 0.22), inset -2px -2px 4px rgba(255, 255, 255, 0.95)",
                      }}
                    >
                      <span
                        className="font-num text-xs sm:text-sm lg:text-base font-extrabold text-[#1d5ca9]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.num}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-[#1d5ca9] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="text-right pl-3 flex-shrink-0">
                  <span className="inline-flex px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wider uppercase bg-[#1d5ca9]/10 text-[#1d5ca9] group-hover:bg-[#1d5ca9] group-hover:text-white transition-all duration-300">
                    {item.badge}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 sm:mt-16 lg:mt-20 flex flex-wrap items-center justify-center gap-5 sm:gap-10 lg:gap-12 text-slate-600 text-xs sm:text-sm font-semibold tracking-wide border-t border-slate-100 pt-8 sm:pt-10"
        >
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#1d5ca9]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                clipRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                fillRule="evenodd"
              />
            </svg>
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#1d5ca9]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                clipRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                fillRule="evenodd"
              />
            </svg>
            <span>Zero Tier Restrictions</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#1d5ca9]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                clipRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                fillRule="evenodd"
              />
            </svg>
            <span>Guaranteed Transparent</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
