const fs = require("fs");
const path = require("path");
const s = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");

async function compileTailwind() {
  const rootDir = path.resolve(__dirname, "..");
  const cssEntry = path.join(rootDir, "src/app/globals.css");

  const customTokens = `
:root {
  --primary: #1D5CA9;
  --primary-dark: #154784;
  --primary-line: #D6E4F4;
  --primary-tint: #EBF3FC;
  --secondary: #FDFDFD;
  --ink: #0C1A2E;
  --font-sans: 'PP Neue Montreal', 'Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

@theme {
  --font-sans: 'PP Neue Montreal', 'Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --color-primary: #1D5CA9;
  --color-primary-dark: #154784;
  --color-primary-line: #D6E4F4;
  --color-primary-tint: #EBF3FC;
  --color-secondary: #FDFDFD;
  --color-ink: #0C1A2E;
}
`;

  const compiler = await s.compile('@import "tailwindcss";\n' + customTokens, {
    base: rootDir,
    from: cssEntry,
    shouldRewriteUrls: true,
    onDependency: () => {},
  });

  const scanner = new Scanner({
    sources: [
      {
        base: path.join(rootDir, "src"),
        pattern: "**/*.{js,jsx,ts,tsx}",
        negated: false,
      },
    ],
  });

  const candidates = scanner.scan();

  const additional = [
    "text-primary",
    "bg-primary",
    "border-primary-line",
    "divide-primary-line",
    "bg-primary-tint",
    "bg-secondary",
    "text-secondary",
    "text-ink",
    "bg-ink",
    "fill-primary",
    "hover:bg-primary-dark",
    "hover:bg-primary-tint/60",
    "hover:bg-primary",
    "hover:text-primary",
    "hover:text-secondary",
    "bg-secondary/95",
    "bg-secondary/85",
    "bg-secondary/80",
    "bg-secondary/60",
    "from-secondary/95",
    "via-secondary/85",
    "via-secondary/80",
    "to-secondary/60",
    "border-secondary/30",
    "text-secondary/80",
    "text-secondary/70",
    "text-secondary/60",
    "text-ink/80",
    "text-ink/75",
    "text-ink/70",
    "text-ink/65",
    "text-ink/60",
    "text-ink/50",
    "bg-primary-tint/50",
    "bg-primary/10",
    "hover:fill-primary/30",
  ];

  const allCandidates = Array.from(new Set([...candidates, ...additional]));
  const compiledCss = compiler.build(allCandidates);

  const fullCss = `/* ==========================================
 * AI Jamin - Design System & Tailwind CSS v4
 * Primary: #1D5CA9 | Secondary: #FDFDFD
 * Font: Neue Montreal (PP Neue Montreal)
 * ========================================== */
@import "tailwindcss";
@import url('https://fonts.cdnfonts.com/css/pp-neue-montreal');

@font-face {
  font-family: 'Neue Montreal';
  src: local('Neue Montreal'), local('PP Neue Montreal'), local('NeueMontreal-Regular');
  font-display: swap;
}

${compiledCss}

/* Custom theme helpers */
.text-primary { color: #1D5CA9; }
.bg-primary { background-color: #1D5CA9; }
@media (hover: hover) and (min-width: 640px) {
  .group:hover .group-hover\\:text-white { color: #ffffff !important; }
}
.fill-primary { fill: #1D5CA9; }
.bg-primary-dark { background-color: #154784; }
.hover\\:bg-primary-dark:hover { background-color: #154784; }
.border-primary-line { border-color: #D6E4F4; }
.divide-primary-line > :not([hidden]) ~ :not([hidden]) { border-color: #D6E4F4; }
.bg-primary-tint { background-color: #EBF3FC; }
.bg-primary-tint\\/50 { background-color: rgba(235, 243, 252, 0.5); }
.hover\\:bg-primary-tint\\/60:hover { background-color: rgba(235, 243, 252, 0.6); }
.bg-secondary { background-color: #FDFDFD; }
.bg-secondary\\/95 { background-color: rgba(253, 253, 253, 0.95); }
.bg-secondary\\/85 { background-color: rgba(253, 253, 253, 0.85); }
.bg-secondary\\/80 { background-color: rgba(253, 253, 253, 0.80); }
.bg-secondary\\/60 { background-color: rgba(253, 253, 253, 0.60); }
.text-secondary { color: #FDFDFD; }
.hover\\:text-secondary:hover { color: #FDFDFD; }
.border-secondary\\/30 { border-color: rgba(253, 253, 253, 0.3); }
.text-secondary\\/80 { color: rgba(253, 253, 253, 0.8); }
.text-secondary\\/70 { color: rgba(253, 253, 253, 0.7); }
.text-secondary\\/60 { color: rgba(253, 253, 253, 0.6); }
.text-ink { color: #0C1A2E; }
.text-ink\\/80 { color: rgba(12, 26, 46, 0.8); }
.text-ink\\/75 { color: rgba(12, 26, 46, 0.75); }
.text-ink\\/70 { color: rgba(12, 26, 46, 0.7); }
.text-ink\\/65 { color: rgba(12, 26, 46, 0.65); }
.text-ink\\/60 { color: rgba(12, 26, 46, 0.6); }
.text-ink\\/50 { color: rgba(12, 26, 46, 0.5); }
.bg-ink { background-color: #0C1A2E; }

/* Zero Cost Advantage 3D Styles */
.font-num {
  font-family: 'Space Grotesk', 'PP Neue Montreal', sans-serif;
}

.ambient-glow {
  background: radial-gradient(circle at 35% 45%, rgba(29, 92, 169, 0.08) 0%, rgba(29, 92, 169, 0) 70%);
}

.shimmer-text {
  background: linear-gradient(135deg, #0f2747 0%, #1d5ca9 50%, #2f7ee0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #1d5ca9;
}

@keyframes floatSculpture {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-14px) rotate(1.2deg);
  }
}

.sculpture-float {
  animation: floatSculpture 7s ease-in-out infinite;
}

.monument-torus-outer {
  background: conic-gradient(
    from 215deg at 50% 50%,
    #ffffff 0deg,
    #e5effd 45deg,
    #bed8fc 90deg,
    #6ea4e8 140deg,
    #1d5ca9 190deg,
    #3b82f6 240deg,
    #dbeafe 300deg,
    #ffffff 360deg
  );
  box-shadow: 
    0 40px 90px -20px rgba(29, 92, 169, 0.38),
    0 20px 40px -10px rgba(15, 39, 71, 0.18),
    inset 0 12px 24px rgba(255, 255, 255, 0.95),
    inset 0 -16px 28px rgba(12, 37, 72, 0.45);
}

.monument-torus-inner {
  background: radial-gradient(circle at 45% 40%, #ffffff 0%, #f4f8ff 70%, #d8e8fc 100%);
  box-shadow: 
    inset 6px 12px 24px rgba(15, 39, 71, 0.28),
    inset -6px -10px 18px rgba(255, 255, 255, 0.9),
    0 8px 18px rgba(29, 92, 169, 0.12);
}

.glass-specular {
  background: linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 65%);
}

.glass-fee-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(246, 250, 255, 0.8) 100%);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(226, 238, 255, 0.9);
  box-shadow: 
    0 18px 36px -12px rgba(29, 92, 169, 0.08),
    0 6px 16px -6px rgba(15, 39, 71, 0.04),
    inset 0 1px 2px rgba(255, 255, 255, 0.95),
    inset 0 -1px 3px rgba(29, 92, 169, 0.05);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease;
  transform: perspective(1000px) translateZ(0);
}

.glass-fee-card:hover {
  transform: perspective(1000px) translateY(-4px) translateZ(10px);
  border-color: rgba(29, 92, 169, 0.35);
  box-shadow: 
    0 26px 48px -14px rgba(29, 92, 169, 0.18),
    0 10px 22px -6px rgba(15, 39, 71, 0.08),
    inset 0 2px 4px rgba(255, 255, 255, 1),
    inset 0 -2px 6px rgba(29, 92, 169, 0.08);
}

.micro-orb {
  background: radial-gradient(circle at 32% 28%, #ffffff 0%, #edf5ff 38%, #c5defd 72%, #1d5ca9 140%);
  box-shadow: 
    inset -3px -4px 8px rgba(29, 92, 169, 0.4),
    inset 3px 4px 8px rgba(255, 255, 255, 1),
    0 10px 20px -5px rgba(29, 92, 169, 0.3);
}

.micro-orb-inner {
  background: #ffffff;
  box-shadow: 
    inset 2px 3px 6px rgba(29, 92, 169, 0.22),
    inset -2px -2px 4px rgba(255, 255, 255, 0.95);
}

/* Custom Animations */
@keyframes heroFadeInUp {
  0% {
    opacity: 0;
    transform: translateY(22px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes heroGlowPulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.65;
    transform: scale(1.12);
  }
}

@keyframes heroFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@keyframes tickerScroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-ticker {
  animation: tickerScroll 32s linear infinite;
  will-change: transform;
}

.ticker-wrap:hover .animate-ticker {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .animate-ticker {
    animation: none;
  }
}

/* Brokerage Range Slider */
.brokerage-slider {
  -webkit-appearance: none;
  appearance: none;
  height: 10px;
  border-radius: 9999px;
  outline: none;
  cursor: pointer;
}

.brokerage-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background: #ffffff;
  border: 3px solid #1D5CA9;
  box-shadow: 0 2px 6px rgba(12, 26, 46, 0.25);
  cursor: grab;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.brokerage-slider::-webkit-slider-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 10px rgba(29, 92, 169, 0.35);
}

.brokerage-slider::-webkit-slider-thumb:active {
  cursor: grabbing;
  transform: scale(1.14);
  background: #EBF3FC;
}

.brokerage-slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background: #ffffff;
  border: 3px solid #1D5CA9;
  box-shadow: 0 2px 6px rgba(12, 26, 46, 0.25);
  cursor: grab;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.brokerage-slider::-moz-range-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 10px rgba(29, 92, 169, 0.35);
}

.brokerage-slider::-moz-range-thumb:active {
  cursor: grabbing;
  transform: scale(1.14);
  background: #EBF3FC;
}

.animate-hero-fade {
  animation: heroFadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-hero-fade-delay-1 {
  animation: heroFadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
  opacity: 0;
}

.animate-hero-fade-delay-2 {
  animation: heroFadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
  opacity: 0;
}

.animate-hero-fade-delay-3 {
  animation: heroFadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards;
  opacity: 0;
}

.animate-glow-pulse {
  animation: heroGlowPulse 6s ease-in-out infinite;
}

.animate-float-slow {
  animation: heroFloat 4s ease-in-out infinite;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 4rem;
}

body {
  background-color: #FDFDFD;
  color: #0C1A2E;
  font-family: 'Neue Montreal', 'PP Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
}
`;

  fs.writeFileSync(cssEntry, fullCss, "utf-8");
  console.log(
    `✓ Tailwind CSS compiled with #1D5CA9 / #FDFDFD (${candidates.length} candidates, ${(fullCss.length / 1024).toFixed(1)} KB)`,
  );
}

compileTailwind().catch((err) => {
  console.error("Tailwind compilation error:", err);
  process.exit(1);
});
