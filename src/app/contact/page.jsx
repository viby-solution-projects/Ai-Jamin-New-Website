"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetAppProvider } from "@/context/GetAppContext";
import GetAppModal from "@/components/GetAppModal";
import { Sparkle } from "@/components/Decorative";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { FaWhatsapp, FaPhone, FaInstagram, FaFacebookF } from "react-icons/fa6";

function ContactContent() {
  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-16 sm:pt-18 select-none flex flex-col justify-between overflow-x-hidden">
      {/* ========================================================= */}
      {/* SECTION: SCREEN-FITTING SEAMLESS CONTACT HERO              */}
      {/* ========================================================= */}
      <section className="w-full flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4">
        <div className="w-full max-w-5xl mx-auto flex flex-col justify-center my-auto">
          {/* TOP SECTION: Left Tall Tab + Right Floating White Card */}
          <div className="flex flex-col lg:flex-row lg:items-stretch justify-between">
            {/* Left Header Tab (Pure Seamless Solid Blue #1D5CA9 as in Reference) */}
            <div className="relative w-full lg:w-[56%] bg-[#1D5CA9] rounded-t-[26px] sm:rounded-t-[36px] lg:rounded-tr-[32px] px-6 sm:px-8 lg:px-9 pt-6 sm:pt-7 lg:pt-8 pb-4 sm:pb-5 text-white z-10 shadow-2xs">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase leading-none">
                CONTACTS
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-white/90 font-normal leading-relaxed max-w-md">
                Have any questions or special requests? Feel free to reach out
                to our dedicated team.
              </p>

              {/* Concave fillet seamlessly blending tall tab into lower container (Zero borders/seams) */}
              <div className="hidden lg:block absolute -right-8 bottom-0 w-8 h-8 pointer-events-none z-10">
                <svg viewBox="0 0 32 32" className="w-8 h-8 fill-[#1D5CA9]">
                  <path d="M0,0 A32,32 0 0,0 32,32 L0,32 Z" />
                </svg>
              </div>
            </div>

            {/* Right Notch Area containing Floating White Card */}
            <div className="w-full lg:w-[42%] pt-3 lg:pt-0 pb-3 lg:pb-3 flex">
              <div className="w-full bg-white rounded-[22px] sm:rounded-[28px] px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#0C1A2E] shadow-[5px_5px_0px_#1D5CA9] sm:shadow-[6px_6px_0px_#1D5CA9] text-center flex items-center justify-center">
                <p className="text-xs sm:text-sm lg:text-[14px] font-black uppercase tracking-wide text-[#1D5CA9] leading-snug">
                  CONTACT US TODAY AND LET US MAKE YOUR GUJARAT LAND
                  VERIFICATION SEAMLESS!
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM MAIN CONTAINER (Pure Solid Blue #1D5CA9 Housing the 3 Feature Cards) */}
          <div className="w-full bg-[#1D5CA9] rounded-b-[28px] sm:rounded-b-[40px] lg:rounded-tr-[36px] rounded-tl-[28px] sm:rounded-tl-[40px] lg:rounded-tl-none p-4 sm:p-5 lg:p-6 -mt-[1px] relative shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
              {/* CARD 1: ADDRESS (Exact Feature Card Style from Features.jsx) */}
              <div className="group relative flex flex-col justify-between rounded-[24px] sm:rounded-[26px] border-2 border-[#0C1A2E] bg-white p-4 sm:p-5 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[7px_7px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[9px_9px_0px_#1D5CA9] hover:z-20 cursor-default select-none text-[#0C1A2E]">
                <Sparkle className="absolute -bottom-2.5 -right-2.5 h-7 w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                <div className="relative z-10">
                  {/* Feature Icon Squircle */}
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                    <HiOutlineMapPin className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mt-3.5 text-lg sm:text-xl font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                    Office Location
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    Central Business Hub, Luncikui - Gandevi Rd, Navsari,
                    Gujarat - 396445
                  </p>
                </div>

                <a
                  href="https://maps.google.com/?q=Central+Business+Hub+Navsari+Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-[#0C1A2E] bg-[#1D5CA9] text-white text-xs font-bold shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 transition-all w-fit cursor-pointer"
                >
                  <HiOutlineMapPin className="h-3.5 w-3.5 shrink-0 text-white" />
                  <span>View on Google Maps</span>
                </a>
              </div>

              {/* CARD 2: PHONE & EMAIL (Exact Feature Card Style from Features.jsx) */}
              <div className="group relative flex flex-col justify-between rounded-[24px] sm:rounded-[26px] border-2 border-[#0C1A2E] bg-white p-4 sm:p-5 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[7px_7px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[9px_9px_0px_#1D5CA9] hover:z-20 cursor-default select-none text-[#0C1A2E]">
                <Sparkle className="absolute -bottom-2.5 -right-2.5 h-7 w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                <div className="relative z-10">
                  {/* Feature Icon Squircle */}
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                    <HiOutlinePhone className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mt-3.5 text-lg sm:text-xl font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                    Phone &amp; Email
                  </h3>

                  <div className="mt-1.5 space-y-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    <p>
                      <a
                        href="tel:+919825012345"
                        className="font-semibold text-[#0C1A2E] hover:text-[#1D5CA9] transition-colors"
                      >
                        +91 98250 12345
                      </a>
                    </p>
                    <p>
                      <a
                        href="mailto:support@aijamin.com"
                        className="font-semibold text-[#0C1A2E] hover:text-[#1D5CA9] transition-colors truncate block"
                      >
                        support@aijamin.com
                      </a>
                    </p>
                    <p className="text-[11px] text-gray-500 font-medium pt-0.5">
                      Mon - Sat: 9:00 AM - 7:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Neo-brutalist Action Buttons */}
                <div className="mt-4 flex items-center gap-2.5 flex-wrap">
                  <a
                    href="tel:+919825012345"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-[#0C1A2E] bg-[#1D5CA9] text-white text-xs font-bold shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 transition-all w-fit cursor-pointer"
                  >
                    <HiOutlinePhone className="h-3.5 w-3.5 shrink-0 text-white" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href="mailto:support@aijamin.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-[#0C1A2E] bg-white text-[#1D5CA9] text-xs font-bold shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 hover:bg-[#1D5CA9] hover:text-white transition-all w-fit cursor-pointer"
                  >
                    <HiOutlineEnvelope className="h-3.5 w-3.5 shrink-0" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {/* CARD 3: OUR SOCIALS (Feature Card Style from Features.jsx) */}
              <div className="group relative flex flex-col justify-between rounded-[24px] sm:rounded-[26px] border-2 border-[#0C1A2E] bg-white p-4 sm:p-5 shadow-[6px_6px_0px_#0C1A2E] sm:shadow-[7px_7px_0px_#0C1A2E] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[9px_9px_0px_#1D5CA9] hover:z-20 cursor-default select-none text-[#0C1A2E]">
                <Sparkle className="absolute -bottom-2.5 -right-2.5 h-7 w-7 drop-shadow-xs z-20 pointer-events-none transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />

                <div className="relative z-10">
                  {/* Feature Icon Squircle */}
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border-2 border-[#0C1A2E] bg-[#EBF3FC] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1D5CA9] shadow-[2px_2px_0px_#0C1A2E]">
                    <HiOutlineChatBubbleLeftRight className="h-6 w-6 text-[#1D5CA9] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mt-3.5 text-lg sm:text-xl font-bold tracking-tight text-[#0C1A2E] transition-colors duration-200 group-hover:text-[#1D5CA9]">
                    Our Socials
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    Connect on WhatsApp or social handles for instant land
                    updates.
                  </p>
                </div>

                {/* Neo-brutalist Social Action Buttons */}
                <div className="mt-4 flex items-center gap-2.5 flex-wrap">
                  <a
                    href="https://wa.me/919825012345?text=Hello%20AI%20Jamin!%20I%20want%20to%20connect%20with%20your%20desk."
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#0C1A2E] bg-[#1D5CA9] text-white flex items-center justify-center shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 hover:bg-[#164785] transition-all cursor-pointer"
                  >
                    <FaWhatsapp className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>

                  <a
                    href="tel:+919825012345"
                    aria-label="Phone Call"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#0C1A2E] bg-white text-[#1D5CA9] flex items-center justify-center shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 hover:bg-[#1D5CA9] hover:text-white transition-all cursor-pointer"
                  >
                    <FaPhone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#0C1A2E] bg-white text-[#1D5CA9] flex items-center justify-center shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 hover:bg-[#1D5CA9] hover:text-white transition-all cursor-pointer"
                  >
                    <FaInstagram className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-[#0C1A2E] bg-white text-[#1D5CA9] flex items-center justify-center shadow-[2px_2px_0px_#0C1A2E] hover:shadow-[3px_3px_0px_#0C1A2E] hover:-translate-y-0.5 hover:bg-[#1D5CA9] hover:text-white transition-all cursor-pointer"
                  >
                    <FaFacebookF className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer and App Modal */}
      <Footer />
      <GetAppModal />
    </main>
  );
}

export default function ContactPage() {
  return (
    <GetAppProvider>
      <Navbar />
      <ContactContent />
    </GetAppProvider>
  );
}
