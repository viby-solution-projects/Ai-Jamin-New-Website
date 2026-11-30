"use client";

import React from "react";
import LegalPageLayout from "@/components/LegalPageLayout";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions" lastUpdated="August 20, 2026">
      {/* Introduction */}
      <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
        Welcome to{" "}
        <strong className="font-semibold text-gray-900">AI Jamin</strong>. These
        Terms &amp; Conditions govern your access to and use of the AI Jamin
        website, platform, listings, and related services. By accessing or using
        AI Jamin, creating an account, submitting a property listing, submitting
        a land requirement, or contacting another user through the platform, you
        agree to these Terms &amp; Conditions. If you do not agree with these
        terms, please do not use the platform.
      </p>

      {/* 1. About AI Jamin */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          1. About AI Jamin
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin is an online marketplace designed to connect people
          interested in buying and selling agricultural land and
          non-agricultural (NA) land. AI Jamin currently focuses on real estate
          in Gujarat, specifically Surat &amp; Navsari only, and may expand its
          reach. AI Jamin provides a digital platform for real estate sellers
          and buyers to connect.
        </p>
      </div>

      {/* 2. Eligibility */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          2. Eligibility
        </h2>
        <p className="text-gray-600 leading-relaxed">
          To use certain features of AI Jamin, you must provide accurate
          information and create an account. You represent that:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "The information you provide is accurate and current.",
            "You are legally capable of entering into an agreement.",
            "You will use the platform only for lawful purposes.",
            "You will not impersonate another person.",
            "You will not create an account using false information.",
            "If you are listing a property on behalf of another person, you must have appropriate authorization to do so.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="my-4 p-4 rounded-xl bg-amber-50/80 border-l-4 border-amber-500 text-sm text-amber-950 leading-relaxed">
          <span className="font-bold text-amber-900 mr-1.5">Notice:</span>
          AI Jamin is not responsible to verify the ownership of the property
          and check the false impersonation of the real owner.
        </div>
      </div>

      {/* 3. User Accounts */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          3. User Accounts
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may allow registration using:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Email and password",
            "Google Sign-In",
            "Mobile OTP - SMS (in future)",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          You are responsible for maintaining the confidentiality of your
          account credentials. You must notify AI Jamin if you believe your
          account has been accessed without authorization. AI Jamin reserves the
          right to suspend or terminate accounts that violate these Terms.
        </p>
      </div>

      {/* 4. Property Listings */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          4. Property Listings
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Users may submit listings for:
        </p>
        <ul className="space-y-2 pl-2">
          {["Agricultural Land", "Non-Agricultural (NA) Land"].map(
            (item, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ),
          )}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin currently does not accept listings for residential
          properties, commercial properties, industrial properties, rental
          properties, or other property categories not supported by the
          platform.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Users are responsible for ensuring that all information submitted in a
          listing is accurate. This includes, where applicable: State, District,
          Taluka, Village, Land type, Price, Price unit, Property images,
          Property videos, 7/12 documents, Google Maps location, and additional
          property details.
        </p>
      </div>

      {/* 5. Accuracy of Property Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          5. Accuracy of Property Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The person submitting a property listing is solely responsible for the
          accuracy, legality, ownership, and completeness of the information
          provided. AI Jamin does not guarantee that:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "The seller is the legal owner.",
            "The property description is accurate.",
            "The stated area is accurate.",
            "The stated price is accurate.",
            "The property is free from disputes or encumbrances.",
            "The property has valid permissions.",
            "The property is legally transferable.",
            "Documents uploaded by a user are genuine or complete.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 font-medium leading-relaxed pt-2">
          Users must independently verify all relevant information before
          entering into any transaction.
        </p>
      </div>

      {/* 6. Property Documents */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          6. Property Documents
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Users may upload documents such as 7/12 records or other
          property-related documents. Uploading a document does not mean that AI
          Jamin has legally verified, certified, or guaranteed the authenticity
          of that document.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Buyers should independently verify property records, ownership, title,
          encumbrances, permissions, measurements, land classification, and
          other relevant matters through appropriate government authorities and
          qualified legal professionals.
        </p>
      </div>

      {/* 7. Buyer Requirements */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          7. Buyer Requirements
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Users may submit land requirements through the Buy Listing form.
          Information may include: State, District, Taluka, Villages, Land type,
          Purpose, Specific requirements, and Optional voice recording.
        </p>
        <p className="text-gray-600 leading-relaxed">
          By submitting a requirement, you agree that AI Jamin may use the
          information to facilitate relevant property opportunities and
          communicate with you regarding your requirement.
        </p>
      </div>

      {/* 8. Direct Buyer-Seller Communication */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          8. Direct Buyer-Seller Communication
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may facilitate communication between buyers and sellers. AI
          Jamin is not a party to any agreement, negotiation, payment, sale,
          purchase, transfer, or other transaction between users unless
          expressly stated. Users are responsible for conducting their own due
          diligence before entering into any transaction.
        </p>
      </div>

      {/* 9. No Brokerage / Commission */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          9. No Brokerage / Commission
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin currently does not charge brokerage or commission on
          transactions conducted between users through the platform. AI Jamin
          also does not currently charge users subscription fees or listing fees
          for standard property listings.
        </p>
        <div className="my-4 p-4 rounded-xl bg-blue-50/70 border-l-4 border-[#1D5CA9] text-sm text-[#0C1A2E] leading-relaxed">
          This does not mean that users are exempt from government charges,
          registration fees, stamp duty, taxes, professional fees, legal fees,
          or any other charges applicable to their transaction.
        </div>
      </div>

      {/* 10. User-Submitted Content */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          10. User-Submitted Content
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Users may submit property descriptions, images, videos, documents,
          location information, voice recordings, and other property-related
          materials. You represent that you have the right to submit such
          content and that the content does not knowingly infringe the rights of
          another person.
        </p>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may review, moderate, reject, edit for formatting, suspend,
          or remove content that violates these Terms or appears inaccurate,
          misleading, fraudulent, unlawful, or inappropriate.
        </p>
      </div>

      {/* 11. Prohibited Activities */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          11. Prohibited Activities
        </h2>
        <p className="text-gray-600 leading-relaxed">You must not:</p>
        <ul className="space-y-2 pl-2">
          {[
            "Upload false or misleading property information.",
            "Upload properties you are not authorized to list.",
            "Upload fraudulent documents.",
            "Impersonate another person.",
            "Use the platform for unlawful activities.",
            "Attempt to scam or defraud another user.",
            "Upload malicious software or harmful code.",
            "Attempt to gain unauthorized access to the platform.",
            "Scrape or systematically copy platform content without permission.",
            "Use AI Jamin to send spam.",
            "Create duplicate or misleading listings.",
            "Use the platform for purposes unrelated to legitimate property activity.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 12. Listing Review and Removal */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          12. Listing Review and Removal
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may review listings before or after publication. We may
          reject, suspend, modify, or remove a listing if we believe it:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Contains inaccurate information.",
            "Violates these Terms.",
            "Appears fraudulent or suspicious.",
            "Contains inappropriate content.",
            "Is a duplicate.",
            "Has already been sold or is no longer available.",
            "Violates applicable law.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          AI Jamin is not required to publish every submitted listing.
        </p>
      </div>

      {/* 13. Government Links and Third-Party Services */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          13. Government Links and Third-Party Services
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may provide links to government websites, third-party
          websites, calculators, resources, or other external services. These
          links are provided for convenience and informational purposes. AI
          Jamin does not control external websites and is not responsible for
          their availability, accuracy, security, content, or policies. Users
          should verify information directly with the relevant authority or
          service provider.
        </p>
      </div>

      {/* 14. Intellectual Property */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          14. Intellectual Property
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The AI Jamin name, logo, website design, software, graphics, text,
          original content, and other platform materials may be protected by
          applicable intellectual property laws. You may not copy, reproduce,
          modify, distribute, sell, or commercially exploit AI Jamin content
          without prior written permission, except where permitted by law.
        </p>
      </div>

      {/* 15. Disclaimer of Warranties */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          15. Disclaimer of Warranties
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin provides the platform on an &quot;as available&quot; basis.
          We do not guarantee that:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Every listing is genuine.",
            "Every listing is verified.",
            "Every property is legally transferable.",
            "Every seller is genuine.",
            "Every buyer is genuine.",
            "A transaction will be completed.",
            "Property information will always be accurate.",
            "The website will always be available without interruption.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 16. Limitation of Liability */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          16. Limitation of Liability
        </h2>
        <p className="text-gray-600 leading-relaxed">
          To the maximum extent permitted by applicable law, AI Jamin shall not
          be responsible for losses arising from:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Transactions between users.",
            "Incorrect property information.",
            "Fraud committed by users.",
            "Property disputes.",
            "Document authenticity.",
            "Financial losses.",
            "Delays in transactions.",
            "Decisions made based on information available on the platform.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          Nothing in these Terms excludes liability that cannot legally be
          excluded.
        </p>
      </div>

      {/* 17. Changes to These Terms */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          17. Changes to These Terms
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may update these Terms from time to time. Updated Terms will
          be published on this page with a revised Last Updated date. Your
          continued use of the platform after changes are published constitutes
          acceptance of the updated Terms, to the extent permitted by applicable
          law.
        </p>
      </div>

      {/* 18. Contact */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          18. Contact
        </h2>
        <p className="text-gray-600 leading-relaxed">
          For questions regarding these Terms &amp; Conditions, please contact:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <a
            href="mailto:info@aijamin.in"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-[#1D5CA9] transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlineMail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Email Us</p>
              <p className="text-sm font-bold text-gray-900">info@aijamin.in</p>
            </div>
          </a>

          <a
            href="tel:+919512722011"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-[#1D5CA9] transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1D5CA9] group-hover:bg-[#1D5CA9] group-hover:text-white transition-colors">
              <HiOutlinePhone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Call Us</p>
              <p className="text-sm font-bold text-gray-900">+91 95127 22011</p>
            </div>
          </a>
        </div>
      </div>
    </LegalPageLayout>
  );
}
