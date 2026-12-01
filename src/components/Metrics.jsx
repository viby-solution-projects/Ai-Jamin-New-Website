"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  HiOutlineMapPin,
  HiOutlineMap,
  HiOutlineHomeModern,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";
import { FadeIn, StaggerContainer, StaggerItem } from "./Motion";

const METRICS_DATA = [
  {
    icon: HiOutlineMapPin,
    numericValue: 2,
    displayValue: "2",
    label: "Districts",
    sub: "Surat & Navsari",
  },
  {
    icon: HiOutlineMap,
    numericValue: 24,
    displayValue: "24",
    label: "Talukas",
    sub: "Covered Across Region",
  },
  {
    icon: HiOutlineHomeModern,
    numericValue: 1200,
    suffix: "+",
    displayValue: "1,200+",
    label: "Villages",
    sub: "Total Villages Covered",
  },
  {
    icon: HiOutlineBuildingOffice2,
    numericValue: null,
    displayValue: "Coming Soon",
    label: "Total Properties",
    sub: "Launching on Mobile App",
    isBadge: true,
  },
];

function MetricNumber({ target, suffix = "", formattedFallback }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const startTime = performance.now();
    const durationMs = 1400;
    let frameId;

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReduced, target]);

  const displayed = prefersReduced
    ? formattedFallback
    : `${count.toLocaleString("en-US")}${suffix}`;

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {displayed}
    </span>
  );
}

export default function Metrics({ embedded = false } = {}) {
  const card = (
    <FadeIn direction="up">
      <div className="relative rounded-[26px] sm:rounded-[34px] border-2 border-[#0C1A2E] bg-linear-to-br from-[#E8F1FC] via-[#E2EEFC] to-[#D6E6FA] p-3 sm:p-6 lg:p-8 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[8px_8px_0px_#0C1A2E] overflow-hidden">
        {/* Subtle decorative ring */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/40 border border-white/70" />
        <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-[#1D5CA9]/10 border border-[#1D5CA9]/15" />

        <div className="relative z-10 text-center mb-5 sm:mb-7">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0C1A2E]">
            Focused Regional Coverage
          </h2>
        </div>

        <StaggerContainer
          staggerDelay={0.07}
          delayChildren={0.1}
          className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 items-stretch"
        >
          {METRICS_DATA.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.label} className="h-full">
                <motion.div
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  className="group flex h-full flex-col justify-between rounded-[18px] sm:rounded-[24px] border-2 border-[#0C1A2E] bg-white p-3 sm:p-5 shadow-[4px_4px_0px_#0C1A2E] hover:shadow-[6px_6px_0px_#1D5CA9] transition-shadow duration-300 select-none"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                    <div className="flex h-8 w-8 sm:h-9 sm:w-9 xl:h-10 xl:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border-2 border-[#0C1A2E] bg-[#deecff] text-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E] transition-colors duration-200 group-hover:bg-[#1D5CA9] group-hover:text-white">
                      <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5 xl:h-5 xl:w-5 stroke-[2]" />
                    </div>

                    {item.isBadge ? (
                      <div className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border sm:border-2 border-[#0C1A2E] bg-[#deecff] px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[10px] xl:text-[11px] font-extrabold uppercase tracking-normal sm:tracking-wide text-[#0C1A2E] shadow-[1.5px_1.5px_0px_#0C1A2E] sm:shadow-[2px_2px_0px_#0C1A2E] whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1D5CA9] animate-pulse shrink-0" />
                        <span>{item.displayValue}</span>
                      </div>
                    ) : (
                      <div className="text-lg sm:text-2xl lg:text-[1.6rem] xl:text-[2rem] font-extrabold tracking-tight text-[#1D5CA9] leading-none whitespace-nowrap">
                        <MetricNumber
                          target={item.numericValue}
                          suffix={item.suffix || ""}
                          formattedFallback={item.displayValue}
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-4 sm:mt-5">
                    <h3 className="text-sm sm:text-base lg:text-lg font-extrabold text-[#0C1A2E]">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-gray-600">
                      {item.sub}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </FadeIn>
  );

  if (embedded) {
    return <div className="mt-16 sm:mt-20">{card}</div>;
  }

  return (
    <section
      id="metrics"
      className="relative bg-[#FDFDFD] px-4 py-8 sm:py-10 lg:py-12 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">{card}</div>
    </section>
  );
}
