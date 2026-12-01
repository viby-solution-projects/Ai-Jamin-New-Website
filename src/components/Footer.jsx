"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaPhone, FaEnvelope } from "react-icons/fa6";
import { FadeIn } from "./Motion";

const ESSENTIAL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", highlight: "(0% Charges)", href: "/#charges" },
  { label: "Government Links", href: "/#tools" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact Us", href: "/contact" },
];

const CONTACT_LINKS = [
  {
    label: "+91 95127 22011",
    href: "tel:+919512722011",
    icon: FaPhone,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919512722011",
    icon: FaWhatsapp,
  },
  {
    label: "info@aijamin.in",
    href: "mailto:info@aijamin.in",
    icon: FaEnvelope,
  },
  {
    label: "Instagram",
    href: null,
    disabled: true,
    icon: FaInstagram,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  const handleLogoClick = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
  };

  return (
    <div className="w-full bg-[#FDFDFD]">
      {/* Important Notice Stock-Market Ticker Bar */}
      <div className="ticker-wrap w-full overflow-hidden border-y-2 border-[#0C1A2E] bg-[#1D5CA9] py-2.5 sm:py-3 text-white select-none">
        <div className="animate-ticker flex w-max items-center whitespace-nowrap">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              aria-hidden={idx === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-3 sm:gap-4 pr-10 sm:pr-14 text-xs sm:text-sm font-medium"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-3 py-0.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                Important Notice
              </span>
              <span className="text-white">
                Please verify all land details, ownership documents, and payment
                terms independently before proceeding. AI Jamin only facilitates
                contact between buyers and sellers and bears no responsibility
                for the outcome of any property transaction.
              </span>
              <span className="text-white/50 font-bold" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-6 sm:mt-8 border-t border-[#0C1A2E]/10 bg-[#FDFDFD] text-gray-900 overflow-hidden w-full pb-0 mb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-0 mb-0">
          <FadeIn direction="up">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Brand info */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <Link
                    href="/"
                    onClick={handleLogoClick}
                    className="group inline-flex items-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Image
                        src="/logo_guj.svg"
                        alt="AI Jamin Logo"
                        width={240}
                        height={64}
                        className="w-48 sm:w-56 md:w-60 h-auto object-contain"
                      />
                    </motion.div>
                  </Link>

                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
                    Buy and sell agricultural &amp; NA land with zero brokerage
                    across Surat &amp; Navsari.
                  </p>
                </div>
              </div>

              {/* Navigation and info links */}
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                    Company
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm">
                    {ESSENTIAL_LINKS.map(({ label, highlight, href }) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="group inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                        >
                          {label}
                          {highlight && (
                            <>
                              {" "}
                              <span className="font-bold text-gray-900 transition-colors group-hover:text-[#1D5CA9]">
                                {highlight}
                              </span>
                            </>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                    Support
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm">
                    {CONTACT_LINKS.map(
                      ({ label, href, disabled, icon: Icon }) => (
                        <li key={label}>
                          {disabled ? (
                            <span
                              aria-disabled="true"
                              className="inline-flex items-center gap-2 text-gray-400 opacity-60 cursor-not-allowed select-none"
                            >
                              <Icon className="h-4 w-4 text-gray-400 shrink-0" />
                              <span className="truncate">{label}</span>
                            </span>
                          ) : (
                            <a
                              href={href}
                              target={
                                href.startsWith("http") ? "_blank" : undefined
                              }
                              rel={
                                href.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="inline-flex items-center gap-2 text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1"
                            >
                              <Icon className="h-4 w-4 text-[#1D5CA9] shrink-0" />
                              <span className="truncate">{label}</span>
                            </a>
                          )}
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                    Policies
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm">
                    <li>
                      <Link
                        href="/legal-disclaimer"
                        className="inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                      >
                        Legal Disclaimer
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/listing-policy"
                        className="inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                      >
                        Listing Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/terms"
                        className="inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                      >
                        Terms &amp; Conditions
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/privacy-policy"
                        className="inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Legal & copyright */}
          <div className="mt-12 sm:mt-16 pt-4 flex items-center justify-between text-xs sm:text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-6">
              <Link
                href="/terms"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/privacy-policy"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Privacy
              </Link>
            </div>
            <div>© {currentYear} AI Jamin. All rights reserved.</div>
          </div>
        </div>

        {/* Big Branding Logo at the very bottom - Edge to Edge with Bottom Fade */}
        <div className="relative w-full overflow-hidden select-none pointer-events-none mt-6 sm:mt-8 leading-none pb-0 -mb-[2px]">
          <Image
            src="/logo.svg"
            alt="AI Jamin Large Wordmark"
            width={1145}
            height={220}
            priority
            className="w-full h-auto max-h-[80px] sm:max-h-[150px] md:max-h-[220px] lg:max-h-[290px] xl:max-h-[340px] block select-none pointer-events-none pb-0 mb-0 align-bottom overflow-hidden object-contain mx-auto"
          />
          {/* Bottom White Gradient Overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 sm:h-3/5 bg-gradient-to-t from-[#FDFDFD] via-[#FDFDFD]/60 to-transparent pointer-events-none" />
        </div>
      </footer>
    </div>
  );
}
