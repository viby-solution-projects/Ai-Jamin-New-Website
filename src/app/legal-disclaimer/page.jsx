"use client";

import React from "react";
import LegalPageLayout from "@/components/LegalPageLayout";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";

export default function LegalDisclaimerPage() {
  return (
    <LegalPageLayout title="Legal Disclaimer" lastUpdated="August 20, 2026">
      {/* Introduction */}
      <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
        <strong className="font-semibold text-gray-900">AI Jamin</strong> is an
        online marketplace that facilitates the discovery and connection of
        buyers and sellers of agricultural and non-agricultural (NA) land.
      </p>

      {/* 1. Property Verification */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          1. Property Verification
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Information displayed on AI Jamin may be provided by property owners,
          sellers, agents, or other users. While AI Jamin may review or moderate
          listings, publication of a listing does not by itself constitute a
          legal verification, title certification, ownership certification, or
          guarantee of the property.
        </p>

        <p className="text-gray-900 font-bold pt-2">
          Users should independently verify the following before entering into
          any transaction:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-2">
          {[
            "Ownership and Clear Title",
            "Survey details and Boundary demarcation",
            "7/12 records and 8A records where relevant",
            "Encumbrances, charges, and liens",
            "Litigation, disputes, or court stays",
            "Land classification (Agricultural vs. NA)",
            "NA status and Town Planning permissions",
            "Government restrictions or acquisition notices",
            "Measurement details and physical acreage",
            "Road access and physical approach",
            "Location accuracy and ground check",
            "Applicable government approvals and NOCs",
            "Taxes, local body dues, and revenue cess",
            "Legal transferability of the parcel",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. No Legal or Financial Advice */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          2. No Legal or Financial Advice
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Information provided through AI Jamin, including articles, guides,
          calculators, government links, property information, and other
          resources, is for general informational purposes only. It should not
          be treated as legal, financial, tax, investment, valuation, or
          professional advice.
        </p>
        <div className="my-4 p-4 rounded-xl bg-blue-50/70 border-l-4 border-[#1D5CA9] text-sm text-[#0C1A2E] leading-relaxed">
          Users should consult appropriately qualified legal practitioners,
          revenue consultants, chartered accountants, and registered valuers
          before making decisions relating to land transactions.
        </div>
      </div>

      {/* 3. Government Services */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          3. Government Services &amp; Links
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may provide links to government portals (such as AnyRoR,
          iORA, Garvi, revenue offices) and services for user convenience. AI
          Jamin does not operate or control those government websites and does
          not guarantee the accuracy, availability, or completeness of
          information obtained from them.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Users should always rely on the relevant official government authority
          and certified revenue extracts for official records and legal
          reliance.
        </p>
      </div>

      {/* 4. Transactions Between Users */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          4. Transactions Between Users
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin is not a party to any transactions between buyers and
          sellers. We do not guarantee:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Completion of a transaction.",
            "Accuracy of negotiations or verbal commitments.",
            "Payment capacity or prompt payment by a buyer.",
            "Delivery, physical handover, or registry transfer of property.",
            "Legal validity or enforceability of any private transaction.",
            "Authenticity of user-uploaded records or documents.",
            "True ownership of a listed property.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          Any agreement, memorandum of understanding, token money, or contract
          entered into between users is strictly at their own sole
          responsibility and risk.
        </p>
      </div>

      {/* 5. No Brokerage */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          5. No Brokerage
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin does not currently charge brokerage or commission for
          transactions conducted between buyers and sellers. However, buyers and
          sellers may independently incur statutory and professional costs such
          as:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
          {[
            "Stamp duty and registration fees",
            "Applicable government taxes and cess",
            "Advocate and legal drafting fees",
            "Land survey and demarcation fees",
            "Professional consultation fees",
            "Government revenue fees",
            "Other incidental transaction expenses",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 6. Fraud & Suspicious Listings */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          6. Fraud &amp; Suspicious Listings
        </h2>
        <div className="p-4 rounded-xl bg-amber-50/80 border-l-4 border-amber-500 text-sm text-amber-950 leading-relaxed">
          <span className="font-bold text-amber-900 mr-1.5">Caution:</span>
          Users should exercise extreme caution when dealing with other users.
          Never transfer money, token advances, or deposits solely on the basis
          of information or photos displayed on AI Jamin without physical
          verification and legal due diligence.
        </div>
        <p className="text-gray-600 leading-relaxed">
          If you believe a listing is fraudulent, misleading, duplicated, or
          suspicious, please report it to us immediately:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <a
            href="mailto:info@aijamin.in?subject=Fraud%20or%20Suspicious%20Listing%20Report"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-[#1D5CA9] transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlineMail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">
                Report via Email
              </p>
              <p className="text-sm font-bold text-gray-900">info@aijamin.in</p>
            </div>
          </a>

          <a
            href="https://wa.me/919512722011?text=Hello%20AI%20Jamin%2C%20I%20want%20to%20report%20a%20suspicious%20listing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-emerald-500 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <FaWhatsapp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">WhatsApp Us</p>
              <p className="text-sm font-bold text-gray-900">95127 22011</p>
            </div>
          </a>
        </div>
      </div>
    </LegalPageLayout>
  );
}
