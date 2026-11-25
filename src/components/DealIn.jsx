"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./Motion";

const CATEGORIES = [
  {
    id: "agricultural-1",
    title: "Agricultural Land",
    shortTitle: "Agricultural 1",
    location: "Surat • Navsari • Kamrej",
    image: "/Agricultural%201.jpg",
    fallbackGradient: "from-emerald-950 via-slate-900 to-green-950",
  },
  {
    id: "agricultural-2",
    title: "Fertile Farmland",
    shortTitle: "Agricultural 2",
    location: "Kamrej • Gandevi • Valsad",
    image: "/Agricultural%202.jpg",
    fallbackGradient: "from-teal-950 via-slate-900 to-emerald-950",
  },
  {
    id: "agricultural",
    title: "Agricultural Farmland",
    shortTitle: "Agricultural Land",
    location: "Surat • Navsari • Tapi",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    fallbackGradient: "from-emerald-950 via-slate-900 to-green-950",
  },
  {
    id: "non-agricultural-1",
    title: "Non-Agricultural Land (NA)",
    shortTitle: "Non-Agricultural 1",
    location: "Surat • Navsari • Olpad",
    image: "/Non-Agricultural%201.jpg",
    fallbackGradient: "from-sky-950 via-slate-900 to-blue-950",
  },
  {
    id: "non-agricultural-2",
    title: "Commercial & Industrial NA",
    shortTitle: "Non-Agricultural 2",
    location: "NH 48 • Surat Ring Road • Dahej",
    image: "/Non-Agricultural%202.jpg",
    fallbackGradient: "from-blue-950 via-slate-900 to-slate-950",
  },
];

export default function DealIn() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, 2200);

    return () => clearInterval(timer);
  }, [timerKey, isPaused]);

  const handleSelect = (index) => {
    setActiveIndex(index);
    setTimerKey((k) => k + 1);
  };

  return (
    <section
      id="deal-in"
      className="relative bg-[#FDFDFD] px-4 pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 scroll-mt-20 overflow-hidden"
    >
      <span
        id="listings"
        className="absolute -top-20 block h-0 w-0 invisible"
      />
      <div className="mx-auto max-w-7xl">
        <FadeIn direction="up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            We only deal in
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-3 text-base font-medium text-gray-600 sm:text-lg">
            Strictly verified land categories across Gujarat. No unclear titles,
            no fake listings.
          </p>
        </FadeIn>

        <FadeIn
          direction="up"
          delay={0.15}
          className="mt-10 relative mx-auto max-w-6xl"
        >
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex items-center justify-center gap-2 sm:gap-3.5 lg:gap-4 h-[370px] sm:h-[410px] lg:h-[440px] w-full"
          >
            {CATEGORIES.map((cat, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => handleSelect(index)}
                  onClick={() => handleSelect(index)}
                  className={`relative h-full overflow-hidden cursor-pointer select-none transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isActive
                      ? "flex-[4] sm:flex-[3.5] lg:flex-[3] rounded-3xl sm:rounded-[2.5rem] shadow-2xl shadow-[#1D5CA9]/25 ring-2 ring-[#1D5CA9]/40 z-20"
                      : "flex-[0.7] sm:flex-[0.9] lg:flex-1 rounded-2xl sm:rounded-[2rem] opacity-85 hover:opacity-100 hover:flex-[0.9] sm:hover:flex-[1.1] z-10"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-500 ${
                      isActive
                        ? "scale-105 filter-none brightness-105 saturate-110"
                        : "scale-100 filter-none brightness-90 saturate-90 hover:brightness-100 hover:saturate-100"
                    }`}
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />

                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${cat.fallbackGradient} -z-10`}
                  />

                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                        : "bg-black/35 hover:bg-black/20"
                    }`}
                  />

                  <AnimatePresence>
                    {isActive ? (
                      <motion.div
                        key="active-info"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-20 flex h-full flex-col justify-end p-5 sm:p-6"
                      >
                        <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/20 bg-black/60 p-4 sm:p-5 lg:p-6 shadow-2xl backdrop-blur-xl text-white">
                          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#1D5CA9]">
                            Land Category
                          </span>
                          <h3 className="mt-1 text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                            {cat.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-white/80 font-medium">
                            {cat.location}
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="inactive-title"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="relative z-20 flex h-full flex-col justify-center items-center p-3 sm:p-4 text-white"
                      >
                        <div className="[writing-mode:vertical-rl] rotate-180">
                          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-white/90 drop-shadow-sm whitespace-nowrap">
                            {cat.shortTitle}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
