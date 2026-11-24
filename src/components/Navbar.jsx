"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";
import { nav } from "../app/data";
import { useGetApp } from "../context/GetAppContext";

// 4-point Sparkle Star with dark outline matching AI Jamin design system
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

// Dot Matrix Background Accent (signature ::: pattern)
const DotMatrix = ({
  className = "",
  rows = 4,
  cols = 4,
  dotClass = "bg-[#0C1A2E]",
}) => (
  <div
    className={`pointer-events-none select-none grid gap-1.5 ${className}`}
    style={{
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    }}
  >
    {[...Array(rows * cols)].map((_, i) => (
      <span key={i} className={`h-1 w-1 rounded-full ${dotClass}`} />
    ))}
  </div>
);

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isPastHero, setIsPastHero] = useState(!isHome);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openGetApp } = useGetApp();

  // Lock body scroll when mobile full-screen menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Scrollspy & Hero detection for homepage
  useEffect(() => {
    if (!isHome) {
      setIsPastHero(true);
      setActiveSection("");
      return;
    }

    const sectionIds = nav
      .filter(([_, href]) => href.startsWith("#"))
      .map(([_, href]) => href.slice(1));

    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsPastHero(rect.bottom <= 68);
      } else {
        setIsPastHero(true);
      }

      // Offset for sticky navbar
      const scrollPosition = window.scrollY + 140;

      // Highlight last section if scrolled to page bottom
      const isBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      if (isBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let currentSection = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = id;
            break;
          }
        }
      }

      // Fallback: pick the closest section scrolled past
      if (!currentSection && window.scrollY > 250) {
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(sectionIds[i]);
          if (el && el.offsetTop <= scrollPosition) {
            currentSection = sectionIds[i];
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  const resolveHref = (href) => {
    if (href.startsWith("#")) {
      return isHome ? href : `/${href}`;
    }
    return href;
  };

  const getIsActive = (href) => {
    if (href.startsWith("#")) {
      return isHome && activeSection === href.slice(1);
    }
    return pathname === href;
  };

  const handleNavClick = (href) => {
    if (href.startsWith("#")) {
      setActiveSection(href.slice(1));
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ease-in-out bg-[#FDFDFD]/95 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 sm:h-17 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left Side: Brand Logo */}
          <div className="flex items-center shrink-0">
            <a href="/" className="group flex items-center shrink-0">
              <div className="relative flex items-center h-5.5 sm:h-6.5">
                <img
                  src="/logo-nav-blue.png"
                  onError={(e) => {
                    e.currentTarget.src = "/Logo-blue.png";
                  }}
                  alt="AI Jamin Logo"
                  className="h-5.5 sm:h-6.5 w-auto object-contain"
                />
              </div>
            </a>
          </div>

          {/* Centered Desktop Navigation Links */}
          <nav
            aria-label="Main"
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-5 lg:gap-7 xl:gap-8"
          >
            {nav.map(([label, href]) => {
              const targetHref = resolveHref(href);
              const isActive = getIsActive(href);
              return (
                <a
                  key={href}
                  href={targetHref}
                  onClick={() => handleNavClick(href)}
                  className={`relative py-1 text-xs lg:text-[14px] xl:text-[15px] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "text-[#1D5CA9] font-bold"
                      : "text-gray-700 hover:text-[#1D5CA9] font-medium"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[#1D5CA9] transition-all" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {/* Desktop Pill CTA Button with #1D5CA9 & Signature Theme Shadow */}
            <button
              type="button"
              onClick={() => openGetApp()}
              className="rounded-full bg-[#1D5CA9] hover:bg-[#154784] border-2 border-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E] hover:shadow-[3.5px_3.5px_0px_#0C1A2E] px-5 sm:px-6 py-2 text-sm font-bold text-white transition-all duration-300 active:scale-95 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0px_#0C1A2E]"
            >
              Get App
            </button>

            {/* Mobile Animated Hamburger Trigger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-white text-[#0C1A2E] shadow-[2px_2px_0px_#0C1A2E] transition-all duration-200 md:hidden active:scale-95"
              aria-label="Open full screen navigation"
            >
              <HiBars3 className="h-6 w-6 stroke-[2.2]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#FDFDFD] md:hidden transition-all duration-300 ease-out ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-5"
        }`}
      >
        {/* Background Decorative Matrix and Sparkles */}
        <DotMatrix
          rows={5}
          cols={5}
          className="absolute top-20 right-6 opacity-20 pointer-events-none"
        />
        <DotMatrix
          rows={4}
          cols={4}
          className="absolute bottom-32 left-6 opacity-15 pointer-events-none"
        />
        <Sparkle className="absolute top-28 left-8 h-6 w-6 pointer-events-none opacity-40" />

        {/* Top Header inside Full Screen Menu */}
        <div className="flex h-16 sm:h-17 shrink-0 items-center justify-between border-b-2 border-[#0C1A2E]/10 px-5 sm:px-8 bg-white/80 backdrop-blur-md">
          <a
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center"
          >
            <img
              src="/logo-nav-blue.png"
              onError={(e) => {
                e.currentTarget.src = "/Logo-blue.png";
              }}
              alt="AI Jamin Logo"
              className="h-6 w-auto object-contain"
            />
          </a>

          {/* Close Button */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-white text-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E] transition-all duration-200 hover:bg-[#1D5CA9] hover:text-white active:scale-95"
            aria-label="Close navigation"
          >
            <HiXMark className="h-6 w-6 stroke-[2.2]" />
          </button>
        </div>

        {/* Scrollable Center Nav Links with Staggered Entrance */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 flex flex-col justify-center">
          <div className="mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1D5CA9]">
              Navigation Menu
            </span>
          </div>

          <nav className="flex flex-col divide-y divide-gray-100">
            {nav.map(([label, href], index) => {
              const targetHref = resolveHref(href);
              const isActive = getIsActive(href);
              return (
                <a
                  key={href}
                  href={targetHref}
                  onClick={() => {
                    handleNavClick(href);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${index * 45}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between py-3.5 sm:py-4 transition-all duration-300 ease-out transform ${
                    mobileMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-6 opacity-0"
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-bold text-[#1D5CA9]/70 group-hover:text-[#1D5CA9] transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight transition-all duration-200 ${
                        isActive
                          ? "text-[#1D5CA9] translate-x-1"
                          : "text-[#0C1A2E] group-hover:text-[#1D5CA9] group-hover:translate-x-1"
                      }`}
                    >
                      {label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isActive && (
                      <span className="rounded-full border border-[#1D5CA9] bg-[#EBF3FC] px-2 py-0.5 text-[10px] font-extrabold text-[#1D5CA9]">
                        Active
                      </span>
                    )}
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-transparent text-[#0C1A2E]/40 transition-all duration-200 group-hover:border-[#0C1A2E] group-hover:bg-[#EBF3FC] group-hover:text-[#1D5CA9] group-hover:shadow-[2px_2px_0px_#0C1A2E]">
                      <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Full-Screen Action Bar */}
        <div className="shrink-0 border-t-2 border-[#0C1A2E]/10 bg-white/95 backdrop-blur-md px-6 pt-4 pb-6 sm:px-8">
          {/* Big Neobrutalist Get App Button */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openGetApp();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0C1A2E] bg-[#1D5CA9] py-3.5 text-base font-extrabold text-white shadow-[4px_4px_0px_#0C1A2E] transition-all hover:bg-[#154682] active:scale-[0.98] active:shadow-[1px_1px_0px_#0C1A2E] cursor-pointer"
          >
            <span>Get AI Jamin App</span>
            <HiArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
