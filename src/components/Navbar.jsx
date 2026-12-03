"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "../app/data";
import { useGetApp } from "../context/GetAppContext";
import { Sparkle, DotMatrix } from "./Decorative";
import { Floating } from "./Motion";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimerRef = useRef(null);
  const { openGetApp } = useGetApp();

  // Prevent background scroll when mobile menu is active
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Ensure non-hash page navigations (e.g. /about, /contact) always start at the top hero section
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  // Track active section on home page scroll
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = nav
      .filter(([_, href]) => href.startsWith("#"))
      .map(([_, href]) => href.slice(1));

    const lockScrollSpy = (duration = 900) => {
      isProgrammaticScrollRef.current = true;
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
      scrollLockTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, duration);
    };

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) return;

      const scrollPosition = window.scrollY + 140;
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
      setActiveSection(currentSection);
    };

    const initialHash = window.location.hash.slice(1);
    if (initialHash && sectionIds.includes(initialHash)) {
      setActiveSection(initialHash);
      lockScrollSpy(800);
    } else {
      handleScroll();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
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

  const handleNavClick = (href, e) => {
    if (href.startsWith("#")) {
      const id = href.slice(1);
      setActiveSection(id);
      isProgrammaticScrollRef.current = true;
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
      scrollLockTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 900);

      if (isHome) {
        const targetEl = document.getElementById(id);
        if (targetEl) {
          e?.preventDefault();
          const headerOffset = 72;
          const targetTop =
            targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
          requestAnimationFrame(() => {
            window.scrollTo({
              top: Math.max(0, targetTop),
              behavior: "smooth",
            });
          });
        }
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const handleLogoClick = (e) => {
    setActiveSection("");
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300 bg-[#FDFDFD]/95 backdrop-blur-md"
      >
        <div className="relative mx-auto flex h-16 sm:h-17 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              onClick={handleLogoClick}
              className="group flex items-center shrink-0"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center h-5.5 sm:h-6.5"
              >
                <Image
                  src="/logo-nav-blue.png"
                  alt="AI Jamin Logo"
                  width={140}
                  height={26}
                  priority
                  className="h-5.5 sm:h-6.5 w-auto object-contain"
                />
              </motion.div>
            </Link>
          </div>

          <nav
            aria-label="Main"
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 lg:gap-2 xl:gap-3"
          >
            {nav.map(([label, href]) => {
              const targetHref = resolveHref(href);
              const isActive = getIsActive(href);
              return (
                <Link
                  key={href}
                  href={targetHref}
                  onClick={(e) => handleNavClick(href, e)}
                  className={`relative rounded-full px-2.5 lg:px-3.5 py-1.5 text-xs lg:text-[14px] xl:text-[15px] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#EBF3FC] text-[#1D5CA9] font-bold"
                      : "text-gray-700 hover:bg-[#EBF3FC]/70 hover:text-[#1D5CA9] font-medium"
                  }`}
                >
                  <motion.span
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.15 }}
                    className="inline-block"
                  >
                    {label}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#1D5CA9]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={() => openGetApp()}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative rounded-full bg-[#1D5CA9] hover:bg-[#154784] border-2 border-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E] hover:shadow-[3.5px_3.5px_0px_#0C1A2E] px-5 sm:px-6 py-2 text-sm font-bold text-white transition-shadow cursor-pointer"
            >
              <span>Get App</span>
              <span className="pointer-events-none absolute -top-2 -right-1.5 rounded-full border border-[#0C1A2E] bg-[#deecff] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#0C1A2E] shadow-[1.5px_1.5px_0px_#0C1A2E] leading-none whitespace-nowrap">
                Coming Soon
              </span>
            </motion.button>

            <motion.button
              onClick={() => setMobileMenuOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.15 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-white text-[#0C1A2E] shadow-[2px_2px_0px_#0C1A2E] md:hidden cursor-pointer"
              aria-label="Open full screen navigation"
            >
              <HiBars3 className="h-6 w-6 stroke-[2.2]" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Navigation Overlay with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#FDFDFD] md:hidden select-none"
          >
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
            <Floating className="absolute top-28 left-8 pointer-events-none opacity-40">
              <Sparkle className="h-6 w-6" />
            </Floating>

            <div className="flex h-16 sm:h-17 shrink-0 items-center justify-between border-b-2 border-[#0C1A2E]/10 px-5 sm:px-8 bg-white/80 backdrop-blur-md">
              <Link
                href="/"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleLogoClick(e);
                }}
                className="flex items-center"
              >
                <Image
                  src="/logo-nav-blue.png"
                  alt="AI Jamin Logo"
                  width={140}
                  height={26}
                  className="h-6 w-auto object-contain"
                />
              </Link>

              <motion.button
                onClick={() => setMobileMenuOpen(false)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0C1A2E] bg-white text-[#0C1A2E] shadow-[2.5px_2.5px_0px_#0C1A2E] transition-colors active:bg-[#EBF3FC] cursor-pointer"
                aria-label="Close navigation"
              >
                <HiXMark className="h-6 w-6 stroke-[2.2]" />
              </motion.button>
            </div>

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
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + index * 0.045,
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={targetHref}
                        onClick={(e) => {
                          setMobileMenuOpen(false);
                          handleNavClick(href, e);
                        }}
                        className="group flex items-center justify-between py-3.5 sm:py-4 transition-all duration-200"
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
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="shrink-0 border-t-2 border-[#0C1A2E]/10 bg-white/95 backdrop-blur-md px-6 pt-4 pb-6 sm:px-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  openGetApp();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0C1A2E] bg-[#1D5CA9] py-3.5 text-base font-extrabold text-white shadow-[4px_4px_0px_#0C1A2E] transition-colors hover:bg-[#154682] cursor-pointer"
              >
                <span>Get AI Jamin App</span>
                <span className="rounded-full border border-[#0C1A2E] bg-[#deecff] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0C1A2E] leading-none">
                  Coming Soon
                </span>
                <HiArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
