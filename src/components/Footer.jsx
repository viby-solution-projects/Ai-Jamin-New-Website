import React from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white text-gray-900 overflow-hidden w-full pb-0 mb-0">
      {/* Upper Footer Links Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-0 mb-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Brand Column (Logo, Tagline) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Logo */}
              <a href="/" className="group inline-flex items-center gap-3">
                <img
                  src="/logo-nav-blue.png"
                  onError={(e) => {
                    e.currentTarget.src = "/Logo-blue.png";
                  }}
                  alt="AI Jamin Logo"
                  className="h-8 sm:h-9 md:h-8 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </a>

              {/* Tagline / Subtitle */}
              <p className="mt-2 text-xs font-bold text-primary tracking-wide uppercase">
                Gujarat&apos;s Land Marketplace
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
                Buy and sell verified agricultural &amp; NA land with zero
                brokerage across Surat, Navsari &amp; Gujarat.
              </p>
            </div>
          </div>

          {/* Right Links Columns: Essential Links, Social Media, Quick Info */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Essential Links */}
            <div>
              <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                Essential Links
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="/#features"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/#charges"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Pricing (0% Charges)
                  </a>
                </li>
                <li>
                  <a
                    href="/#tools"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Land Tools
                  </a>
                </li>
                <li>
                  <a
                    href="/#deal-in"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    We Deal In
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-600 transition-colors hover:text-primary font-medium"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Social Media */}
            <div>
              <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                Social Media
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                  >
                    <FaInstagram className="h-4 w-4 text-primary" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                  >
                    <FaFacebookF className="h-4 w-4 text-primary" />
                    <span>Facebook</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                  >
                    <FaXTwitter className="h-4 w-4 text-primary" />
                    <span>Twitter (X)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://whatsapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary"
                  >
                    <FaWhatsapp className="h-4 w-4 text-primary" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Gujarat Desks */}
            <div>
              <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                Coverage
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li className="font-medium text-gray-900">Surat District</li>
                <li>Navsari District</li>
                <li>Bharuch Corridor</li>
                <li>Kamrej &amp; Olpad Hubs</li>
                <li className="pt-1 text-xs text-primary font-semibold">
                  0% Brokerage Assured
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Terms & Privacy on Left, Copyright on Right */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 flex items-center justify-between text-xs sm:text-sm text-gray-500 font-medium">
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
          <div>© {new Date().getFullYear()} AI Jamin. All rights reserved.</div>
        </div>

        {/* Massive Wordmark: Subtle -2 / -3 Negative Bottom Margin */}
        <div className="w-full overflow-hidden select-none pointer-events-none mt-2 sm:mt-4 leading-none pb-0 -mb-2 sm:-mb-3">
          <svg
            viewBox="0 0 1200 308"
            className="w-full h-auto block select-none pointer-events-none pb-0 mb-0 align-bottom"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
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
                <stop offset="25%" stopColor="#1D5CA9" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#1D5CA9" stopOpacity="0.55" />
                <stop offset="82%" stopColor="#1D5CA9" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#1D5CA9" stopOpacity="0.04" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="300"
              fill="url(#footerWordmarkGrad)"
              style={{
                fontFamily:
                  "'PP Neue Montreal', 'Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontWeight: 900,
                fontSize: "350px",
                letterSpacing: "-0.04em",
              }}
              textLength="1200"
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
