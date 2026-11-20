import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa6";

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

        {/* Cinematic Scrim Overlays */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/75" />
      </div>

      {/* Ambient Pulsing Glow Animation */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] sm:h-[420px] w-[580px] sm:w-[720px] max-w-full rounded-full bg-gradient-to-tr from-[#1D5CA9]/35 via-cyan-400/20 to-transparent blur-3xl animate-glow-pulse" />

      {/* Hero Foreground Content with Smooth Animations */}
      <div className="relative z-28 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Main Headline with Entrance Animation - Solid Pure White Text */}
        <h1 className="animate-hero-fade-delay-1 mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-2xl sm:text-6xl lg:text-7xl">
          Land in Gujarat, <br className="hidden sm:inline" />
          <span className="text-white">checked before you visit.</span>
        </h1>

        {/* Store Download Buttons with Solid White Logos */}
        <div className="animate-hero-fade-delay-2 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          {/* Google Play (Crisp White Logo) */}
          <a
            href="#"
            className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/20 bg-black/60 px-5 sm:px-6 py-2.5 sm:py-3 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-white/40 hover:bg-black/80 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_25px_rgba(255,255,255,0.2)] active:scale-95"
            aria-label="Get it on Google Play"
          >
            <FaGooglePlay className="h-7 w-7 shrink-0 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/80">
                GET IT ON
              </span>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white">
                Google Play
              </span>
            </div>
          </a>

          {/* App Store (Crisp White Apple Logo) */}
          <a
            href="#"
            className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/20 bg-black/60 px-5 sm:px-6 py-2.5 sm:py-3 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-white/40 hover:bg-black/80 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_25px_rgba(255,255,255,0.2)] active:scale-95"
            aria-label="Download on the App Store"
          >
            <FaApple className="h-7 w-7 shrink-0 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium leading-tight text-white/80">
                Download on the
              </span>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white">
                App Store
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
