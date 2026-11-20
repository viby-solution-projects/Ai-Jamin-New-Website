import React from "react";
import { HiChevronDown } from "react-icons/hi2";
import { FaApple } from "react-icons/fa6";

// Official Google Play 4-color gradient icon
const GooglePlayColorIcon = ({ className = "h-7 w-7 shrink-0" }) => (
  <svg
    viewBox="0 0 512 512"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient
        id="gp_blue_grad"
        x1="286.7"
        y1="202.3"
        x2="31.8"
        y2="-52.6"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#00A0FF" />
        <stop offset="0.007" stopColor="#00A1FF" />
        <stop offset="0.26" stopColor="#00BEFF" />
        <stop offset="0.512" stopColor="#00D2FF" />
        <stop offset="0.76" stopColor="#00DFFF" />
        <stop offset="1" stopColor="#00E3FF" />
      </linearGradient>
      <linearGradient
        id="gp_red_grad"
        x1="428.4"
        y1="256"
        x2="48.7"
        y2="256"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#FFE000" />
        <stop offset="0.409" stopColor="#FFBD00" />
        <stop offset="0.775" stopColor="#FFA500" />
        <stop offset="1" stopColor="#FF9C00" />
      </linearGradient>
      <linearGradient
        id="gp_yellow_grad"
        x1="311.8"
        y1="277.6"
        x2="153.9"
        y2="435.4"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#FF3A44" />
        <stop offset="1" stopColor="#C31162" />
      </linearGradient>
      <linearGradient
        id="gp_green_grad"
        x1="140.6"
        y1="90"
        x2="299.7"
        y2="249.1"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#32A071" />
        <stop offset="0.069" stopColor="#2DA771" />
        <stop offset="0.476" stopColor="#15CF74" />
        <stop offset="0.801" stopColor="#06E775" />
        <stop offset="1" stopColor="#00F076" />
      </linearGradient>
    </defs>
    <path
      d="M48.7 24.3C45.3 27.9 43.3 33.6 43.3 40.9v430.2c0 7.3 2 13 5.4 16.6l0.9 0.9 240.9-240.9v-5.7L49.6 23.4l-0.9 0.9z"
      fill="url(#gp_blue_grad)"
    />
    <path
      d="M370.2 321.1l-80.5-80.5v-5.7l80.5-80.5 1.8 1 95.3 54.2c27.2 15.5 27.2 40.8 0 56.3l-95.3 54.2-1.8 1z"
      fill="url(#gp_red_grad)"
    />
    <path
      d="M291.5 240.6L48.7 483.4c8.9 9.5 23.6 10.6 40.1 1.3l273.2-155.3-70.5-8.8z"
      fill="url(#gp_yellow_grad)"
    />
    <path
      d="M291.5 271.4l70.5-70.5L88.8 45.6c-16.5-9.4-31.2-8.2-40.1 1.3l242.8 224.5z"
      fill="url(#gp_green_grad)"
    />
  </svg>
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

        {/* Cinematic Scrim Overlays */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/75" />
      </div>

      {/* Ambient Pulsing Glow Animation */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] sm:h-[420px] w-[580px] sm:w-[720px] max-w-full rounded-full bg-gradient-to-tr from-[#1D5CA9]/35 via-cyan-400/20 to-transparent blur-3xl animate-glow-pulse" />

      {/* Hero Foreground Content with Smooth Animations */}
      <div className="relative z-28 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Main Headline with Entrance Animation */}
        <h1 className="animate-hero-fade-delay-1 mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-2xl sm:text-6xl lg:text-7xl">
          Land in Gujarat, <br className="hidden sm:inline" />
          <span className="bg-linear-to-r from-white via-white to-blue-200 bg-clip-text text-transparent">
            checked before you visit.
          </span>
        </h1>

        {/* Store Download Buttons with Colorful Google Play Logo & Micro-animations */}
        <div className="animate-hero-fade-delay-2 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          {/* Google Play (Full Official Colorful Logo) */}
          <a
            href="#"
            className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/20 bg-black/60 px-5 sm:px-6 py-2.5 sm:py-3 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-white/40 hover:bg-black/80 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_25px_rgba(0,210,255,0.25)] active:scale-95"
            aria-label="Get it on Google Play"
          >
            <GooglePlayColorIcon className="h-7 w-7 shrink-0 drop-shadow-[0_2px_10px_rgba(0,210,255,0.45)] transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/75">
                GET IT ON
              </span>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white">
                Google Play
              </span>
            </div>
          </a>

          {/* App Store (Crisp Apple Logo) */}
          <a
            href="#"
            className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/20 bg-black/60 px-5 sm:px-6 py-2.5 sm:py-3 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-white/40 hover:bg-black/80 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_25px_rgba(255,255,255,0.2)] active:scale-95"
            aria-label="Download on the App Store"
          >
            <FaApple className="h-7 w-7 shrink-0 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium leading-tight text-white/75">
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
