"use client";

import React, { useState, useEffect } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { nav } from "../app/data";
import { useGetApp } from "../context/GetAppContext";

export default function Navbar() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openGetApp } = useGetApp();

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // The navbar is approx 68px high.
        // As soon as the bottom of the hero section reaches the navbar height or higher,
        // the hero section is finished.
        setIsPastHero(rect.bottom <= 68);
      } else {
        setIsPastHero(window.scrollY > 500);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out ${
        isPastHero
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
          : "bg-black/15 backdrop-blur-xs border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-17 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left Side: Brand Logo + Desktop Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8 xl:gap-10">
          <a href="#" className="group flex items-center shrink-0">
            <div className="relative flex items-center h-5.5 sm:h-6.5">
              {/* White Logo (Image 1 - Hero Section) */}
              <img
                src="/logo-nav-white.png"
                onError={(e) => {
                  e.currentTarget.src = "/Logo-white.png";
                }}
                alt="AI Jamin Logo"
                className={`h-5.5 sm:h-6.5 w-auto object-contain transition-opacity duration-300 ease-in-out ${
                  isPastHero ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
              />
              {/* Blue Logo (Image 2 - Scrolled / Past Hero) */}
              <img
                src="/logo-nav-blue.png"
                onError={(e) => {
                  e.currentTarget.src = "/Logo-blue.png";
                }}
                alt="AI Jamin Logo"
                className={`absolute inset-0 h-5.5 sm:h-6.5 w-auto object-contain transition-opacity duration-300 ease-in-out ${
                  isPastHero
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }`}
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-4 lg:gap-6 xl:gap-8 md:flex"
          >
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={`text-sm lg:text-[15px] font-medium transition-colors duration-200 whitespace-nowrap ${
                  isPastHero
                    ? "text-gray-700 hover:text-[#1D5CA9]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* Blue Pill CTA Button (opens Get App modal) */}
          <button
            type="button"
            onClick={() => openGetApp()}
            className={`rounded-full px-5 sm:px-6 py-2 text-sm font-bold text-white transition-all duration-300 active:scale-95 cursor-pointer ${
              isPastHero
                ? "bg-[#1D5CA9] hover:bg-[#154784] border-2 border-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E] hover:shadow-[3.5px_3.5px_0px_#0C1A2E] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0px_#0C1A2E]"
                : "bg-[#1D5CA9] hover:bg-[#154784] border border-white/30 shadow-[0_4px_16px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_22px_rgba(29,92,169,0.7)] hover:border-white/50 hover:-translate-y-0.5 active:translate-y-0"
            }`}
          >
            Get App
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors md:hidden ${
              isPastHero
                ? "border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200"
                : "border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-black/50"
            }`}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? (
              <HiXMark className="h-5 w-5" />
            ) : (
              <HiBars3 className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav Menu */}
      {mobileMenuOpen && (
        <div
          className={`mx-4 mt-2 mb-3 rounded-2xl border p-5 shadow-xl md:hidden transition-all ${
            isPastHero
              ? "border-gray-200 bg-white text-gray-900"
              : "border-white/15 bg-black/90 text-white backdrop-blur-xl"
          }`}
        >
          <nav className="flex flex-col gap-4 text-center">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium transition-colors ${
                  isPastHero
                    ? "text-gray-700 hover:text-[#1D5CA9]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openGetApp();
              }}
              className={`mt-2 w-full rounded-xl py-2.5 text-sm font-bold text-white transition-all duration-300 active:scale-95 cursor-pointer ${
                isPastHero
                  ? "bg-[#1D5CA9] hover:bg-[#154784] border-2 border-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E]"
                  : "bg-[#1D5CA9] hover:bg-[#154784] border border-white/30 shadow-[0_4px_16px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_rgba(29,92,169,0.6)]"
              }`}
            >
              Get App
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
