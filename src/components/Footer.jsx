import React from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-gray-900">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8">
        {/* Main Footer Content */}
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

          {/* Right Links Columns: Essential Links, Social Media, Legal */}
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
                    Pricing (0 Charges)
                  </a>
                </li>
                <li>
                  <a
                    href="/#tools"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    AnyRoR Land Tools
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
                    <span>WhatsApp Community</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h3 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                Legal
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="#terms"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Terms &amp; Condition
                  </a>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#cookies"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#disclaimer"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Revenue Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Location */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} AI Jamin Technologies. All rights
            reserved.
          </p>
          <p className="flex items-center gap-2">
            <span>Made with trust in Gujarat</span>
            <span>•</span>
            <span>Surat | Navsari | Bharuch</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
