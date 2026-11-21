import React from "react";
import { HiCheck } from "react-icons/hi2";

const DealIn = () => {
  return (
    <section
      id="listings"
      className="bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-slate-200/60 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            We only deal in
          </h2>

          <div className="mx-auto mt-2.5 flex flex-col items-center gap-1">
            <div className="h-1 w-24 rounded-full bg-primary" />
            <div className="h-0.5 w-14 rounded-full bg-primary/40" />
          </div>

          <p className="mt-4 text-base text-gray-600 sm:text-lg">
            Strictly verified land categories across Gujarat. No unclear titles,
            no fake listings.
          </p>
        </div>

        {/* Comparison Cards (Matching wireframe) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
          {/* Card 1: Agricultural Land */}
          <div className="relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-[#1D5CA9]/[0.05] via-white to-[#1D5CA9]/[0.08] p-7 sm:p-9 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-[#1D5CA9]/10">
            <div>
              {/* Category Title & Subtitle */}
              <h3 className="text-2xl font-black text-gray-900">
                Agricultural Land
              </h3>
              <p className="mt-1 text-sm font-semibold text-primary">
                Farmland &amp; agriculture
              </p>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                For farming, organic cultivation, canal-touch fields, and
                long-term agricultural landholding in Gujarat.
              </p>

              {/* Checklist */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                  What&apos;s verified &amp; included:
                </h4>
                <ul className="mt-4 space-y-3 text-xs sm:text-sm text-gray-600">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>Verified 7/12 &amp; 8A village revenue records</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      Farmer (Khedut) eligibility &amp; title confirmation
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>Physical boundary survey &amp; pillar marking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>Canal &amp; borewell water access confirmed</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>Direct negotiation with authentic landowner</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: Non-Agricultural Land (Featured Card matching middle card in wireframe) */}
          <div className="relative flex flex-col justify-between rounded-3xl border-2 border-primary/40 bg-linear-to-b from-[#1D5CA9]/[0.08] via-white to-[#1D5CA9]/[0.05] p-7 sm:p-9 shadow-lg shadow-[#1D5CA9]/15 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-2xl hover:shadow-[#1D5CA9]/20">
            {/* Popular Badge */}
            <div className="absolute -top-3.5 right-8 rounded-full bg-primary px-3.5 py-0.5 text-xs font-bold text-white shadow-sm">
              Investment Focus
            </div>

            <div>
              {/* Category Title & Subtitle */}
              <h3 className="text-2xl font-black text-gray-900">
                Non-Agricultural Land
              </h3>
              <p className="mt-1 text-sm font-semibold text-primary">
                NA plots &amp; investment
              </p>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Residential plots, commercial highway frontage, and industrial
                land with sanctioned NA permissions.
              </p>

              {/* Checklist */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                  What&apos;s verified &amp; included:
                </h4>
                <ul className="mt-4 space-y-3 text-xs sm:text-sm text-gray-600">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>Sanctioned NA Order ready for construction</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      100% Title clearance &amp; zero encumbrance certificate
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      30ft to 60ft wide road approach physically confirmed
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>SUDA / SMC / Urban authority zoning clear</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <HiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      Full Sub-Registrar registration &amp; legal assistance
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealIn;
