"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
import { FadeIn } from "./Motion";

const ESSENTIAL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Features", href: "/#features" },
  { label: "Pricing (0% Charges)", href: "/#charges" },
  { label: "Land Tools", href: "/#tools" },
  { label: "We Deal In", href: "/#deal-in" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact Us", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Twitter (X)", href: "https://twitter.com", icon: FaXTwitter },
  { label: "WhatsApp", href: "https://whatsapp.com", icon: FaWhatsapp },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FDFDFD] text-gray-900 overflow-hidden w-full pb-0 mb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-0 mb-0">
        <FadeIn direction="up">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Brand info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <Link href="/" className="group inline-flex items-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src="/logo-nav-blue.png"
                      alt="AI Jamin Logo"
                      width={140}
                      height={32}
                      className="h-8 sm:h-9 md:h-8 w-auto object-contain"
                    />
                  </motion.div>
                </Link>

                <p className="mt-2 text-xs font-bold text-primary tracking-wide uppercase">
                  Gujarat&apos;s Land Marketplace
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
                  Buy and sell verified agricultural &amp; NA land with zero
                  brokerage across Surat, Navsari &amp; Gujarat.
                </p>
              </div>
            </div>

            {/* Navigation and info links */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Essential Links
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {ESSENTIAL_LINKS.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="inline-block text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1 font-medium"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Social Media
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-gray-600 transition-all hover:text-[#1D5CA9] hover:translate-x-1"
                      >
                        <Icon className="h-4 w-4 text-[#1D5CA9]" />
                        <span>{label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  Coverage
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-gray-600">
                  <li className="font-medium text-gray-900">Surat District</li>
                  <li>Navsari District</li>
                  <li>Bharuch Corridor</li>
                  <li>Kamrej &amp; Olpad Hubs</li>
                  <li className="pt-1 text-xs text-[#1D5CA9] font-semibold">
                    0% Brokerage Assured
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Legal & copyright */}
        <div className="mt-12 sm:mt-16 pt-4 flex items-center justify-between text-xs sm:text-sm text-gray-500 font-medium">
          <div className="flex items-center gap-6">
            <a
              href="#terms"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Terms
            </a>
            <a
              href="#privacy"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Privacy
            </a>
          </div>
          <div>© {currentYear} AI Jamin. All rights reserved.</div>
        </div>

        {/* Wordmark branding SVG */}
        <div className="w-full overflow-hidden select-none pointer-events-none mt-3 sm:mt-5 leading-none pb-0 -mb-2 sm:-mb-3">
          <svg
            viewBox="0 0 1260 310"
            className="w-full h-auto block select-none pointer-events-none pb-0 mb-0 align-bottom overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="footerWordmarkGrad"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#1D5CA9" stopOpacity="1" />
                <stop offset="35%" stopColor="#1D5CA9" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#1D5CA9" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#1D5CA9" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            <text
              x="630"
              y="298"
              textAnchor="middle"
              fill="url(#footerWordmarkGrad)"
              style={{
                fontFamily:
                  "'PP Neue Montreal', 'Neue Montreal', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontWeight: 900,
                fontSize: "350px",
                letterSpacing: "-0.04em",
              }}
              textLength="1140"
              lengthAdjust="spacingAndGlyphs"
            >
              AI Jamin
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
