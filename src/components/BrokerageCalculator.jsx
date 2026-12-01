"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { HiOutlineArrowPath, HiOutlineXMark } from "react-icons/hi2";
import { FadeIn } from "./Motion";

const DEFAULT_PROPERTY_VALUE = 5000000;
const MIN_PROPERTY_VALUE = 0;
const MAX_PROPERTY_VALUE = 500000000;
const PROPERTY_STEP = 500000;
const DEFAULT_PERCENTAGE = 2;
const MIN_PERCENTAGE = 0;
const MAX_PERCENTAGE = 10;

const PROPERTY_PRESETS = [
  { label: "₹50L", value: 5000000 },
  { label: "₹5 Cr", value: 50000000 },
  { label: "₹25 Cr", value: 250000000 },
  { label: "₹50 Cr", value: 500000000 },
];

function formatINR(value) {
  if (!Number.isFinite(value) || value <= 0) return "₹0";
  return `₹${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(value)}`;
}

function formatIndianDigits(digits) {
  if (!digits) return "";
  const num = Number(digits);
  if (!Number.isFinite(num)) return "";
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(num);
}

function SavingsDoughnutChart({
  propertyValue,
  percentage,
  brokerageAmount,
  propertyRatio,
  percentageRatio,
}) {
  const size = 360;
  const center = size / 2;

  const outerRadius = 150;
  const outerCircumference = 2 * Math.PI * outerRadius;
  const outerOffset = outerCircumference * (1 - propertyRatio);

  const innerRadius = 110;
  const innerCircumference = 2 * Math.PI * innerRadius;
  const innerOffset = innerCircumference * (1 - percentageRatio);

  const formattedSavings = formatINR(brokerageAmount);
  const amountSizeClass =
    formattedSavings.length >= 11
      ? "text-xl sm:text-[1.75rem]"
      : formattedSavings.length >= 9
        ? "text-2xl sm:text-[2.1rem]"
        : "text-3xl sm:text-[2.65rem]";

  return (
    <div className="relative flex items-center justify-center mx-auto w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[370px] lg:h-[370px]">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full -rotate-90"
        role="img"
        aria-label={`Savings doughnut chart: You save ${formattedSavings} on ${formatINR(propertyValue)} property value at ${percentage}% brokerage`}
      >
        {/* Outer Ring Track (Property Value) */}
        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke="#BDD5F4"
          strokeWidth="26"
        />
        {/* Outer Ring Progress (Property Value) */}
        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke="#0F356B"
          strokeWidth="26"
          strokeLinecap="round"
          strokeDasharray={outerCircumference}
          strokeDashoffset={outerOffset}
          style={{
            transition: "stroke-dashoffset 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />

        {/* Inner Ring Track (Brokerage Saved) */}
        <circle
          cx={center}
          cy={center}
          r={innerRadius}
          fill="none"
          stroke="#D4F2E4"
          strokeWidth="24"
        />
        {/* Inner Ring Progress (Brokerage Saved) */}
        <circle
          cx={center}
          cy={center}
          r={innerRadius}
          fill="none"
          stroke="#059669"
          strokeWidth="24"
          strokeLinecap="round"
          strokeDasharray={innerCircumference}
          strokeDashoffset={innerOffset}
          style={{
            transition: "stroke-dashoffset 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </svg>

      {/* Center Readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-emerald-600">
          You Save
        </span>
        <span
          className={`mt-0.5 font-extrabold tracking-tight text-[#0C1A2E] tabular-nums leading-tight whitespace-nowrap ${amountSizeClass}`}
        >
          {formattedSavings}
        </span>
      </div>
    </div>
  );
}

export default function BrokerageCalculator() {
  const [propertyValue, setPropertyValue] = useState(DEFAULT_PROPERTY_VALUE);
  const [propertyInput, setPropertyInput] = useState(
    formatIndianDigits(String(DEFAULT_PROPERTY_VALUE)),
  );
  const [propertyError, setPropertyError] = useState("");

  const [percentage, setPercentage] = useState(DEFAULT_PERCENTAGE);
  const [percentageInput, setPercentageInput] = useState(
    String(DEFAULT_PERCENTAGE),
  );
  const [percentageError, setPercentageError] = useState("");

  const propertyInputRef = useRef(null);

  const handlePropertyChange = (e) => {
    const raw = e.target.value;
    const cursorPos = e.target.selectionStart ?? raw.length;

    if (raw.includes("-")) {
      setPropertyError("Property value cannot be negative.");
    } else if (/[^0-9,]/.test(raw)) {
      setPropertyError("Please enter numbers only.");
    } else {
      setPropertyError("");
    }

    const digitsBeforeCursor = raw
      .slice(0, cursorPos)
      .replace(/\D/g, "").length;

    const cleanedDigits = raw.replace(/\D/g, "").slice(0, 10);
    if (!cleanedDigits) {
      setPropertyValue(0);
      setPropertyInput("");
      return;
    }

    const parsedNumeric = Number(cleanedDigits);
    if (parsedNumeric > MAX_PROPERTY_VALUE) {
      setPropertyValue(MAX_PROPERTY_VALUE);
      setPropertyInput(formatIndianDigits(String(MAX_PROPERTY_VALUE)));
      setPropertyError("Maximum property value is ₹50,00,00,000 (₹50 Cr).");
      return;
    }

    const formatted = formatIndianDigits(cleanedDigits);
    setPropertyValue(parsedNumeric);
    setPropertyInput(formatted);

    requestAnimationFrame(() => {
      const el = propertyInputRef.current;
      if (!el) return;
      let digitsSeen = 0;
      let nextPos = formatted.length;
      for (let i = 0; i < formatted.length; i += 1) {
        if (/\d/.test(formatted[i])) {
          digitsSeen += 1;
        }
        if (digitsSeen === digitsBeforeCursor) {
          nextPos = i + 1;
          break;
        }
      }
      if (digitsBeforeCursor === 0) nextPos = 0;
      el.setSelectionRange(nextPos, nextPos);
    });
  };

  const handleSelectPreset = (val) => {
    setPropertyValue(val);
    setPropertyInput(formatIndianDigits(String(val)));
    setPropertyError("");
  };

  const handleClearProperty = () => {
    setPropertyValue(0);
    setPropertyInput("");
    setPropertyError("");
    propertyInputRef.current?.focus();
  };

  const handlePropertySliderChange = (e) => {
    const val = Number(e.target.value);
    setPropertyValue(val);
    setPropertyInput(val > 0 ? formatIndianDigits(String(val)) : "");
    setPropertyError("");
  };

  const handleSliderChange = (e) => {
    const val = parseFloat(e.target.value);
    setPercentage(val);
    setPercentageInput(String(val));
    setPercentageError("");
  };

  const handlePercentageInputChange = (e) => {
    const raw = e.target.value;

    if (raw === "") {
      setPercentageInput("");
      setPercentage(0);
      setPercentageError("");
      return;
    }

    if (raw.includes("-")) {
      setPercentageError("Brokerage percentage cannot be negative.");
      return;
    }

    if (!/^\d*\.?\d{0,2}$/.test(raw)) {
      setPercentageError("Enter a valid percentage between 0% and 10%.");
      return;
    }

    const parsed = parseFloat(raw);
    if (Number.isNaN(parsed)) {
      setPercentageInput(raw);
      setPercentage(0);
      return;
    }

    if (parsed > MAX_PERCENTAGE) {
      setPercentageError("Maximum brokerage percentage is 10%.");
      setPercentageInput(String(MAX_PERCENTAGE));
      setPercentage(MAX_PERCENTAGE);
      return;
    }

    setPercentageError("");
    setPercentageInput(raw);
    setPercentage(parsed);
  };

  const handlePercentageBlur = () => {
    if (percentageInput === "" || percentageInput === ".") {
      setPercentage(0);
      setPercentageInput("0");
      setPercentageError("");
      return;
    }
    const clamped = Math.min(
      MAX_PERCENTAGE,
      Math.max(MIN_PERCENTAGE, parseFloat(percentageInput) || 0),
    );
    const normalized = Number(clamped.toFixed(2));
    setPercentage(normalized);
    setPercentageInput(String(normalized));
    setPercentageError("");
  };

  const handleReset = () => {
    setPropertyValue(DEFAULT_PROPERTY_VALUE);
    setPropertyInput(formatIndianDigits(String(DEFAULT_PROPERTY_VALUE)));
    setPropertyError("");
    setPercentage(DEFAULT_PERCENTAGE);
    setPercentageInput(String(DEFAULT_PERCENTAGE));
    setPercentageError("");
  };

  const brokerageAmount = (propertyValue * percentage) / 100;
  const propertyRatio = Math.min(
    1,
    Math.max(0, propertyValue / MAX_PROPERTY_VALUE),
  );
  const percentageRatio = Math.min(
    1,
    Math.max(0, percentage / MAX_PERCENTAGE),
  );
  const propertySliderFillPercent = propertyRatio * 100;
  const sliderFillPercent = percentageRatio * 100;

  return (
    <section
      id="calculator"
      className="relative bg-[#FDFDFD] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-10 sm:pb-12 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <FadeIn direction="up" className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#0C1A2E] uppercase">
            CALCULATE YOUR BROKERAGE{" "}
            <span className="text-[#1D5CA9]">INSTANTLY</span>
          </h2>

          <div className="mx-auto mt-1.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-[#1D5CA9]" />
            <div className="h-0.5 w-14 rounded-full bg-[#1D5CA9]/40" />
          </div>

          <p className="mt-2 text-xs sm:text-sm lg:text-base font-medium text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Enter your property value and adjust the brokerage percentage to
            calculate the total commission instantly.
          </p>
        </FadeIn>

        {/* 2-Column Split matching AI Jamin Neo-Brutalist Blue Theme */}
        <FadeIn direction="up" delay={0.1} className="mt-5 sm:mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
            {/* LEFT SIDE: Compact Calculator Card */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-[22px] sm:rounded-[26px] border-2 border-[#0C1A2E] bg-linear-to-br from-white via-[#F7FAFF] to-[#E8F1FC] p-4 sm:p-5 shadow-[5px_5px_0px_#0C1A2E] flex flex-col justify-between">
                <div>
                  {/* Top Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-extrabold text-[#0C1A2E]">
                      Total Property Value
                    </span>

                    <div className="inline-flex items-center overflow-hidden rounded-full bg-[#EBF3FC] border border-[#0C1A2E] text-[11px] font-bold">
                      <span className="px-2.5 py-0.5 text-gray-600 border-r border-[#0C1A2E]/20">
                        Max Limit
                      </span>
                      <span className="px-2.5 py-0.5 font-extrabold text-[#1D5CA9] tabular-nums">
                        ₹50 Cr
                      </span>
                    </div>
                  </div>

                  {/* Preset Pills Row */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {PROPERTY_PRESETS.map((preset) => {
                      const isSelected = propertyValue === preset.value;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => handleSelectPreset(preset.value)}
                          className={`rounded-full border px-3 py-0.5 text-xs font-bold transition-all cursor-pointer tabular-nums ${
                            isSelected
                              ? "border-[#0C1A2E] bg-[#1D5CA9] text-white shadow-[1.5px_1.5px_0px_#0C1A2E]"
                              : "border-[#0C1A2E]/20 bg-[#deecff]/70 text-[#1D5CA9] hover:border-[#0C1A2E] hover:bg-[#deecff]"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Underline Property Value Input */}
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between gap-2 border-b-2 border-[#0C1A2E]/15 pb-1 focus-within:border-[#1D5CA9] transition-colors">
                      <div className="flex min-w-0 flex-1 items-baseline gap-1.5">
                        <span className="text-xl sm:text-2xl font-extrabold text-[#1D5CA9] select-none shrink-0">
                          ₹
                        </span>
                        <input
                          ref={propertyInputRef}
                          id="property-value-input"
                          type="text"
                          inputMode="numeric"
                          value={propertyInput}
                          onChange={handlePropertyChange}
                          placeholder="Enter Property Value"
                          aria-label="Total Property Value"
                          aria-invalid={Boolean(propertyError)}
                          className="w-full min-w-0 bg-transparent text-xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#0C1A2E] placeholder:text-gray-300 placeholder:text-base sm:placeholder:text-lg placeholder:font-semibold focus:outline-none tabular-nums"
                        />
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {propertyInput && (
                          <button
                            type="button"
                            onClick={handleClearProperty}
                            aria-label="Clear property value"
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EBF3FC] text-[#1D5CA9] hover:bg-[#1D5CA9] hover:text-white transition-colors cursor-pointer"
                          >
                            <HiOutlineXMark className="h-3.5 w-3.5 stroke-[2.2]" />
                          </button>
                        )}
                        <span className="text-xs font-extrabold text-[#0C1A2E]">
                          INR
                        </span>
                      </div>
                    </div>

                    {/* Property Value Slider */}
                    <div className="mt-2.5">
                      <input
                        type="range"
                        min={MIN_PROPERTY_VALUE}
                        max={MAX_PROPERTY_VALUE}
                        step={PROPERTY_STEP}
                        value={propertyValue}
                        onChange={handlePropertySliderChange}
                        aria-label="Total property value slider"
                        className="brokerage-slider w-full"
                        style={{
                          background: `linear-gradient(to right, #1D5CA9 0%, #1D5CA9 ${propertySliderFillPercent}%, #D6E4F4 ${propertySliderFillPercent}%, #D6E4F4 100%)`,
                        }}
                      />
                      <div className="mt-1 flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-gray-500 tabular-nums">
                        <span>₹0</span>
                        <span>₹12.5 Cr</span>
                        <span>₹25 Cr</span>
                        <span>₹37.5 Cr</span>
                        <span>₹50 Cr</span>
                      </div>
                    </div>

                    {propertyError && (
                      <p
                        role="alert"
                        className="mt-1 text-[11px] font-semibold text-red-600"
                      >
                        {propertyError}
                      </p>
                    )}
                  </div>

                  {/* Brokerage Percentage Slider + Manual Input */}
                  <div className="mt-3 pt-3 border-t-2 border-[#0C1A2E]/10">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <label
                          htmlFor="brokerage-percent-input"
                          className="block text-sm font-extrabold text-[#0C1A2E]"
                        >
                          Brokerage Percentage
                        </label>
                        <span className="text-[11px] font-medium text-gray-500">
                          Drag slider or enter manually (0% – 10%)
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-full bg-[#deecff] px-3 py-0.5 border border-[#0C1A2E] shadow-[1.5px_1.5px_0px_#0C1A2E] focus-within:bg-white transition-colors">
                        <input
                          id="brokerage-percent-input"
                          type="text"
                          inputMode="decimal"
                          value={percentageInput}
                          onChange={handlePercentageInputChange}
                          onBlur={handlePercentageBlur}
                          aria-label="Brokerage percentage"
                          className="w-10 bg-transparent text-right text-sm sm:text-base font-extrabold text-[#1D5CA9] focus:outline-none tabular-nums"
                        />
                        <span className="text-sm font-extrabold text-[#0C1A2E] select-none">
                          %
                        </span>
                      </div>
                    </div>

                    <div className="mt-2">
                      <input
                        type="range"
                        min={MIN_PERCENTAGE}
                        max={MAX_PERCENTAGE}
                        step={0.1}
                        value={percentage}
                        onChange={handleSliderChange}
                        aria-label="Brokerage percentage slider"
                        className="brokerage-slider w-full"
                        style={{
                          background: `linear-gradient(to right, #1D5CA9 0%, #1D5CA9 ${sliderFillPercent}%, #D6E4F4 ${sliderFillPercent}%, #D6E4F4 100%)`,
                        }}
                      />
                      <div className="mt-1 flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-gray-500 tabular-nums">
                        <span>0%</span>
                        <span>2.5%</span>
                        <span>5%</span>
                        <span>7.5%</span>
                        <span>10%</span>
                      </div>
                    </div>

                    {percentageError && (
                      <p
                        role="alert"
                        className="mt-1 text-[11px] font-semibold text-red-600"
                      >
                        {percentageError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Inner Soft-Tinted Highlighted Result Box */}
                <div className="mt-3 rounded-[16px] bg-linear-to-r from-[#EBF3FC] via-[#deecff] to-[#CFE3FB] border-2 border-[#0C1A2E] p-3 sm:p-3.5 shadow-[3px_3px_0px_#0C1A2E]">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#0C1A2E]/15 pb-2">
                    <div>
                      <span className="block text-[11px] font-bold text-[#0C1A2E]/75">
                        Calculated Brokerage
                      </span>
                      <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1D5CA9] leading-tight tabular-nums">
                        {formatINR(brokerageAmount)}
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      onClick={handleReset}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0C1A2E] bg-[#1D5CA9] hover:bg-[#154784] px-3.5 py-1.5 text-xs font-bold text-white shadow-[2px_2px_0px_#0C1A2E] transition-colors cursor-pointer shrink-0"
                    >
                      <HiOutlineArrowPath className="h-3.5 w-3.5 stroke-[2.2]" />
                      <span>Reset Calculator</span>
                    </motion.button>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-4 text-[11px]">
                    <div>
                      <span className="text-gray-600 font-medium">
                        Property Value:{" "}
                      </span>
                      <strong className="text-[#0C1A2E] tabular-nums">
                        {formatINR(propertyValue)}
                      </strong>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Rate: </span>
                      <strong className="text-[#0C1A2E] tabular-nums">
                        {percentage}%
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Live Doughnut Chart Card */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-[22px] sm:rounded-[26px] border-2 border-[#0C1A2E] bg-linear-to-br from-[#FDFDFD] via-[#EBF3FC] to-[#D6E6FA] p-4 sm:p-5 shadow-[5px_5px_0px_#0C1A2E] flex flex-col justify-center gap-3">
                <div className="text-center">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0C1A2E]">
                    Your Brokerage Savings
                  </h3>
                </div>

                <div className="flex items-center justify-center">
                  <SavingsDoughnutChart
                    propertyValue={propertyValue}
                    percentage={percentage}
                    brokerageAmount={brokerageAmount}
                    propertyRatio={propertyRatio}
                    percentageRatio={percentageRatio}
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
