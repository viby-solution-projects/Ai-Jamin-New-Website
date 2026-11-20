import React from "react";
import { HiSparkles, HiChevronDown, HiCheckCircle } from "react-icons/hi2";

const Check = () => (
  <HiCheckCircle className="h-5 w-5 shrink-0 text-primary drop-shadow-xs" />
);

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
      <div className="relative z-28  mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Main Headline */}
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-xl sm:text-6xl lg:text-7xl">
          Land in Gujarat, <br className="hidden sm:inline" />
          checked before you visit.
        </h1>

        {/* Scroll Down Indicator */}
        <div className="mt-10 flex justify-center">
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
