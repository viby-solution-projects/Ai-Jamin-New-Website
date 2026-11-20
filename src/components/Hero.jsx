import React from "react";
import { HiChevronDown } from "react-icons/hi2";
import { FaApple, FaGooglePlay } from "react-icons/fa6";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-10 pb-16 text-center sm:px-8 md:pt-32 md:pb-24"
    >
      {/* Background Video Layer: High Visibility & Clarity */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/hero_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Subtle, clear cinematic scrim so the video is vividly visible */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/75" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-28 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Main Headline */}
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-xl sm:text-6xl lg:text-7xl">
          Land in Gujarat, <br className="hidden sm:inline" />
          checked before you visit.
        </h1>

        {/* App Store & Google Play Download Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          {/* Google Play */}
          <a
            href="#"
            className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-black/60 px-5 py-2.5 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/80 active:scale-95"
            aria-label="Get it on Google Play"
          >
            <FaGooglePlay className="h-6 w-6 text-white transition-transform group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">
                GET IT ON
              </span>
              <span className="text-sm font-bold tracking-tight text-white sm:text-base">
                Google Play
              </span>
            </div>
          </a>

          {/* App Store */}
          <a
            href="#"
            className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-black/60 px-5 py-2.5 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/80 active:scale-95"
            aria-label="Download on the App Store"
          >
            <FaApple className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium leading-tight text-white/70">
                Download on the
              </span>
              <span className="text-sm font-bold tracking-tight text-white sm:text-base">
                App Store
              </span>
            </div>
          </a>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="#charges"
            className="group flex flex-col items-center gap-1.5 text-xs font-semibold text-white/80 transition hover:text-white"
          >
            <span className="text-[10px] tracking-widest uppercase">
              Explore Listings
            </span>
            <HiChevronDown className="h-4 w-4 animate-bounce text-white" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
