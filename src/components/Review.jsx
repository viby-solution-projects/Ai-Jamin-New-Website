"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa6";
import { reviews as defaultReviews } from "../app/data";
import { Sparkle, DotMatrix } from "./Decorative";
import { FadeIn, Floating } from "./Motion";

export default function Review({ reviews = defaultReviews } = {}) {
  const [rev1, rev2, rev3] = reviews;
  const [activeCard, setActiveCard] = React.useState(2);
  const [hoveredCard, setHoveredCard] = React.useState(null);

  // Elevation state: on desktop, mouse hover takes priority; on mobile, activeCard click takes priority
  const isCard1Hovered = hoveredCard === 0;
  const isCard2Hovered = hoveredCard === 1;
  const isCard3Hovered = hoveredCard === 2;

  const isCard1Active = activeCard === 0;
  const isCard2Active = activeCard === 1;
  const isCard3Active = activeCard === 2;

  // On desktop hover: top row is on top if card 1 or 2 is hovered. On mobile: if card 1 or 2 is active.
  const isTopRowOnTop =
    hoveredCard !== null
      ? isCard1Hovered || isCard2Hovered
      : isCard1Active || isCard2Active;

  const card1Elevated =
    isCard1Hovered || (hoveredCard === null && isCard1Active);
  const card2Elevated =
    isCard2Hovered || (hoveredCard === null && isCard2Active);
  const card3Elevated =
    isCard3Hovered || (hoveredCard === null && isCard3Active);

  return (
    <section
      id="reviews"
      className="relative z-10 bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 overflow-hidden scroll-mt-20"
    >
      <span id="review" className="absolute -top-20 block h-0 w-0 invisible" />
      <div className="relative mx-auto max-w-7xl">
        <DotMatrix
          rows={3}
          cols={4}
          className="absolute -top-4 left-2 sm:left-6 lg:left-12 opacity-25 hidden sm:grid"
        />
        <DotMatrix
          rows={4}
          cols={3}
          className="absolute top-2 right-4 sm:right-8 lg:right-16 opacity-25 hidden sm:grid"
        />

        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0C1A2E] sm:text-4xl lg:text-5xl">
            What Matters to Land Buyers and Sellers
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-4 text-base font-medium text-gray-600 sm:text-lg">
            Buying or selling land is an important decision. AI Jamin is being
            built around the needs of people who want a simpler way to explore
            land opportunities and connect with interested buyers or sellers.
          </p>
        </FadeIn>

        <div className="relative mx-auto mt-12 sm:mt-16 max-w-[860px] px-2 sm:px-4">
          <DotMatrix
            rows={4}
            cols={4}
            className="absolute -left-10 sm:-left-16 top-4 opacity-30 hidden sm:grid"
          />
          <DotMatrix
            rows={2}
            cols={6}
            className="absolute left-1/2 -translate-x-1/2 -top-7 opacity-20 hidden md:grid"
          />
          <DotMatrix
            rows={3}
            cols={4}
            className="absolute -right-8 sm:-right-14 top-36 opacity-30 hidden sm:grid"
          />
          <DotMatrix
            rows={3}
            cols={5}
            className="absolute -left-4 sm:-left-10 bottom-2 opacity-25 hidden sm:grid"
          />
          <DotMatrix
            rows={4}
            cols={3}
            className="absolute right-2 sm:-right-8 -bottom-10 opacity-25 hidden sm:grid"
          />

          <svg
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full opacity-30 -z-10"
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M100,50 C300,100 450,300 250,550"
              stroke="#D6E4F4"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="flex flex-col items-center">
            {/* Top Row: Cards 1 and 2 */}
            <div
              className={`flex flex-col md:flex-row items-center justify-center gap-0 md:gap-6 lg:gap-8 w-full transition-all duration-300 ${
                isTopRowOnTop ? "relative z-30" : "relative z-10"
              }`}
            >
              {/* Card 1: Primary Blue */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredCard(0)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setActiveCard(0)}
                className={`w-full max-w-[340px] sm:max-w-[385px] lg:max-w-[400px] relative translate-x-2 md:translate-x-2 md:translate-y-1 transition-all duration-300 ${
                  card1Elevated
                    ? "z-30 -translate-y-2.5 sm:-translate-y-4 scale-[1.02]"
                    : "z-10 opacity-95 md:opacity-100 scale-100 translate-y-0"
                }`}
              >
                <div
                  className={`group relative flex flex-col justify-between rounded-[26px] sm:rounded-[30px] border-2 border-[#0C1A2E] bg-[#1D5CA9] p-6 sm:p-7 cursor-pointer select-none text-white transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${
                    card1Elevated
                      ? "rotate-0 shadow-[14px_14px_0px_#0C1A2E] sm:shadow-[18px_18px_0px_#0C1A2E]"
                      : "rotate-1 md:-rotate-4 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E]"
                  }`}
                >
                  <Floating
                    distance={5}
                    duration={3.2}
                    className="absolute -top-4 -right-2 z-20 pointer-events-none"
                  >
                    <Sparkle className="h-8 w-8 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  </Floating>

                  <div>
                    <div className="flex items-center gap-1 text-amber-300">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} className="h-4 w-4 drop-shadow-xs" />
                      ))}
                    </div>

                    <p className="mt-4 text-xs sm:text-sm font-medium leading-relaxed text-white/95">
                      &ldquo;{rev1?.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t-2 border-white/20 pt-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-white text-xs font-bold text-[#1D5CA9] shadow-2xs">
                      {rev1?.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-white">
                        {rev1?.name}
                      </h3>
                      <p className="truncate text-[11px] font-semibold text-white/80">
                        {rev1?.role} • {rev1?.place}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Soft Sky Blue */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredCard(1)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setActiveCard(1)}
                className={`w-full max-w-[340px] sm:max-w-[385px] lg:max-w-[400px] relative -mt-10 sm:-mt-12 md:mt-0 -translate-x-3 sm:-translate-x-4 md:-translate-x-2 md:translate-y-1 transition-all duration-300 ${
                  card2Elevated
                    ? "z-30 -translate-y-2.5 sm:-translate-y-4 scale-[1.02]"
                    : "z-10 md:z-20 opacity-95 md:opacity-100 scale-100 translate-y-0"
                }`}
              >
                <div
                  className={`group relative flex flex-col justify-between rounded-[26px] sm:rounded-[30px] border-2 border-[#0C1A2E] bg-[#DBEAFE] p-6 sm:p-7 cursor-pointer select-none transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${
                    card2Elevated
                      ? "rotate-0 shadow-[14px_14px_0px_#1D5CA9] sm:shadow-[18px_18px_0px_#1D5CA9]"
                      : "-rotate-2 md:rotate-4 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E]"
                  }`}
                >
                  <Floating
                    distance={5}
                    duration={3.5}
                    delay={0.4}
                    className="absolute -top-3 -left-2 md:-bottom-3 md:left-auto md:-right-3 z-20 pointer-events-none"
                  >
                    <Sparkle className="h-8 w-8 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
                  </Floating>

                  <div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} className="h-4 w-4 drop-shadow-xs" />
                      ))}
                    </div>

                    <p className="mt-4 text-xs sm:text-sm font-medium leading-relaxed text-[#0C1A2E]">
                      &ldquo;{rev2?.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t-2 border-[#0C1A2E]/10 pt-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0C1A2E] bg-white text-xs font-bold text-[#0C1A2E] shadow-2xs">
                      {rev2?.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#0C1A2E]">
                        {rev2?.name}
                      </h3>
                      <p className="truncate text-[11px] font-semibold text-[#0C1A2E]/75">
                        {rev2?.role} • {rev2?.place}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Card: Overlapping White Card (Card 3: Crossed) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveCard(2)}
              className={`w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[420px] relative -mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20 translate-x-3 sm:translate-x-4 md:translate-x-0 transition-all duration-300 ${
                card3Elevated
                  ? "z-30 -translate-y-2.5 sm:-translate-y-4 scale-[1.02]"
                  : "z-10 md:z-20 opacity-95 md:opacity-100 scale-100 translate-y-0"
              }`}
            >
              <div
                className={`group relative flex flex-col justify-between rounded-[26px] sm:rounded-[30px] border-2 border-[#0C1A2E] bg-white p-6 sm:p-7 cursor-pointer select-none transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${
                  card3Elevated
                    ? "rotate-0 shadow-[14px_14px_0px_#1D5CA9] sm:shadow-[18px_18px_0px_#1D5CA9]"
                    : "rotate-[5deg] md:-rotate-1 shadow-[8px_8px_0px_#0C1A2E] sm:shadow-[10px_10px_0px_#0C1A2E]"
                }`}
              >
                <Floating
                  distance={5}
                  duration={3}
                  delay={0.8}
                  className="absolute -bottom-3 -right-3 z-20 pointer-events-none"
                >
                  <Sparkle className="h-8 w-8 drop-shadow-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                </Floating>

                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="h-4 w-4 drop-shadow-xs" />
                    ))}
                  </div>

                  <p className="mt-4 text-xs sm:text-sm font-medium leading-relaxed text-[#0C1A2E]">
                    &ldquo;{rev3?.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t-2 border-[#0C1A2E]/10 pt-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0C1A2E] bg-[#1D5CA9] text-xs font-bold text-white shadow-2xs">
                    {rev3?.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#0C1A2E]">
                      {rev3?.name}
                    </h3>
                    <p className="truncate text-[11px] font-semibold text-[#0C1A2E]/75">
                      {rev3?.role} • {rev3?.place}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
