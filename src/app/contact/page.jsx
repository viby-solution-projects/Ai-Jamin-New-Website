"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import {
  HiArrowTopRightOnSquare,
  HiCheck,
  HiOutlineDocumentDuplicate,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";

function ContactContent() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-28 sm:pt-36 pb-20 select-none">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-8">
        {/* ========================================================= */}
        {/* Centered Classic Header matching Jeffrey's Toys Reference */}
        {/* ========================================================= */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.25em] text-gray-950">
            Contact Us
          </h1>

          <p className="mt-6 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
            AI Jamin is Gujarat&apos;s direct zero-brokerage land marketplace.
            We assist landowners, investors, and farmers with verified revenue
            records, AnyRoR 7/12 title checks, TP scheme demarcations, and
            ground site visits across South Gujarat.
          </p>

          <p className="mt-4 text-xs sm:text-sm font-bold text-gray-900 tracking-wide">
            For all land inquiries and verification requests, please either call
            our desk, message on WhatsApp, or visit our Surat office.
          </p>
        </div>

        {/* ========================================================= */}
        {/* Information Grid (Classic Typography, Clean & Minimal)    */}
        {/* ========================================================= */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
            {/* Column 1: COME VISIT US */}
            <div className="space-y-3">
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-gray-950">
                Come Visit Us
              </h2>
              <div className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium space-y-1">
                <div className="font-semibold text-gray-900">
                  AI Jamin Technologies
                </div>
                <div>Ring Road Commercial Corridor</div>
                <div>Near Surat Central Hub</div>
                <div>Surat, Gujarat – 395002</div>
              </div>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Surat+Ring+Road+Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D5CA9] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <HiArrowTopRightOnSquare className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Column 2: OFFICE HOURS */}
            <div className="space-y-3">
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-gray-950">
                Office Hours
              </h2>
              <div className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium space-y-1.5">
                <div>
                  <span className="font-semibold text-gray-900">
                    Monday – Friday:
                  </span>{" "}
                  9:00 AM – 7:00 PM
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Saturday:</span>{" "}
                  10:00 AM – 6:00 PM
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Sunday:</span>{" "}
                  <span className="text-emerald-700 font-semibold">
                    WhatsApp On-Call
                  </span>
                </div>
              </div>
              <div className="pt-2 text-[11px] text-gray-400 font-medium">
                Indian Standard Time (IST)
              </div>
            </div>

            {/* Column 3: PHONE & EMAIL */}
            <div className="space-y-3 sm:col-span-2 lg:col-span-1">
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-gray-950">
                Direct Contact
              </h2>

              {/* Phone Numbers */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Phone
                </div>
                <div className="flex items-center justify-between">
                  <a
                    href="tel:+919825012345"
                    className="text-sm sm:text-base font-bold text-gray-900 hover:text-[#1D5CA9] transition-colors"
                  >
                    +91 98250 12345
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("+91 98250 12345", "phone")}
                    className="text-xs text-gray-400 hover:text-gray-900 cursor-pointer flex items-center gap-1 transition-colors"
                    title="Copy phone"
                  >
                    {copiedKey === "phone" ? (
                      <span className="text-emerald-600 font-bold text-[11px]">
                        Copied
                      </span>
                    ) : (
                      <HiOutlineDocumentDuplicate className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <div className="text-xs text-gray-500">
                  Alt: +91 (0261) 280-9900
                </div>
              </div>

              {/* Email */}
              <div className="pt-2 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Email
                </div>
                <div className="flex items-center justify-between">
                  <a
                    href="mailto:support@aijamin.in"
                    className="text-xs sm:text-sm font-semibold text-gray-900 hover:text-[#1D5CA9] transition-colors"
                  >
                    support@aijamin.in
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("support@aijamin.in", "email")}
                    className="text-xs text-gray-400 hover:text-gray-900 cursor-pointer flex items-center gap-1 transition-colors"
                    title="Copy email"
                  >
                    {copiedKey === "email" ? (
                      <span className="text-emerald-600 font-bold text-[11px]">
                        Copied
                      </span>
                    ) : (
                      <HiOutlineDocumentDuplicate className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <div className="text-xs text-gray-500">
                  Deals: deals@aijamin.in
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* Action Row matching Classic Minimal Style                 */}
          {/* ========================================================= */}
          <div className="mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-gray-500 font-medium">
              Registered Desk • Surat & South Gujarat Corridor
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919825012345?text=Hello%20AI%20Jamin%2C%20I%20have%20an%20inquiry%20regarding%20land%20in%20Gujarat."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gray-950 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-gray-800 active:scale-95 transition-all"
              >
                <FaWhatsapp className="h-3.5 w-3.5" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href="tel:+919825012345"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold text-gray-900 hover:bg-gray-50 active:scale-95 transition-all"
              >
                <span>Call Helpline</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <GetAppProvider>
      <Navbar />
      <ContactContent />
      <Footer />
      <GetAppModal />
    </GetAppProvider>
  );
}
