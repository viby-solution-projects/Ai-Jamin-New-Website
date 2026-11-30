"use client";

import React from "react";
import LegalPageLayout from "@/components/LegalPageLayout";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";

export default function ListingPolicyPage() {
  return (
    <LegalPageLayout title="Listing Policy" lastUpdated="August 20, 2026">
      {/* Introduction */}
      <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
        This Listing Policy explains the requirements and guidelines for
        creating and publishing property listings on{" "}
        <strong className="font-semibold text-gray-900">AI Jamin</strong>. By
        submitting a property listing, you agree to follow this policy, our
        Terms &amp; Conditions, Privacy Policy, and Legal Disclaimer.
      </p>

      {/* 1. What Can Be Listed */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          1. What Can Be Listed
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin currently accepts listings for:
        </p>
        <ul className="space-y-2 pl-2">
          {["Agricultural Land", "Non-Agricultural (NA) Land"].map(
            (item, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
                <span className="font-medium text-gray-900">{item}</span>
              </li>
            ),
          )}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Listings must be located within the geographical areas currently
          supported by AI Jamin (Surat &amp; Navsari, Gujarat). AI Jamin may
          expand its supported locations and property categories in the future.
        </p>

        <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <h4 className="font-bold text-gray-900 text-sm mb-2">
            Currently Not Accepted:
          </h4>
          <p className="text-xs sm:text-sm text-gray-600 mb-2">
            AI Jamin does not currently accept listings for:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-600">
            {[
              "Residential properties",
              "Apartments or houses",
              "Commercial properties",
              "Industrial properties",
              "Rental properties",
              "Offices or shops",
              "Other unsupported property types",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-gray-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2. Accurate Property Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          2. Accurate Property Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          All information submitted in a listing must be accurate, complete, and
          up to date to the best of the user&apos;s knowledge. This includes:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
          {[
            "District, Taluka & Village",
            "Land type & Land area",
            "Price & Price unit",
            "Property location & Google Maps link",
            "Property description",
            "Road access & Water availability",
            "Other property-related details",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2 font-medium">
          Do not intentionally provide false, misleading, exaggerated, or
          incomplete information.
        </p>
      </div>

      {/* 3. Seller Authorization */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          3. Seller Authorization
        </h2>
        <p className="text-gray-600 leading-relaxed">
          You must have the legal right or appropriate authorization to list a
          property on AI Jamin. You must not list:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Property owned by another person without authorization.",
            "Property you do not have authority to sell.",
            "Fake or fictitious properties.",
            "Properties using another person's identity without permission.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-1">
          If you are listing property on behalf of an owner, you should have
          appropriate authorization from the owner.
        </p>
      </div>

      {/* 4. Property Documents */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          4. Property Documents
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Where requested, sellers may be required to provide supporting
          documents such as:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "7/12 records",
            "8A records",
            "Property-related documents",
            "Other documents required for listing review",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Documents submitted must be genuine and must not be altered, forged,
          or misleading. Uploading a document to AI Jamin does not mean that AI
          Jamin has legally certified the document, verified ownership, or
          guaranteed the property&apos;s title.
        </p>
        <div className="my-4 p-4 rounded-xl bg-blue-50/70 border-l-4 border-[#1D5CA9] text-sm text-[#0C1A2E] leading-relaxed">
          Buyers should independently verify all property documents through the
          relevant government authorities and qualified professionals before
          completing a transaction.
        </div>
      </div>

      {/* 5. Property Images & Videos */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          5. Property Images &amp; Videos
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Images and videos uploaded to a listing must:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Relate directly to the actual property.",
            "Be reasonably clear, genuine, and relevant.",
            "Not intentionally misrepresent the property.",
            "Not contain illegal or inappropriate content.",
            "Not be copied from another property listing without permission.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed font-medium">
          Do not use stock images or photographs of another property to
          represent the listed property.
        </p>
      </div>

      {/* 6. Location Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          6. Location Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Sellers must provide the correct property location to the best of
          their knowledge. If a Google Maps link is provided, it should
          correspond to the listed property. Providing an intentionally
          incorrect location may result in the listing being rejected or
          removed.
        </p>
      </div>

      {/* 7. Pricing */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          7. Pricing
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The price displayed on a listing should represent the seller&apos;s
          current asking price or intended sale price. Sellers should clearly
          select the appropriate price unit and enter the correct amount. AI
          Jamin does not determine, guarantee, or certify the market value of
          any property.
        </p>
      </div>

      {/* 8. Listing Review */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          8. Listing Review
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may review listings before or after publication. Our review
          may include checking whether:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "The required information has been provided.",
            "The listing falls within our supported property categories.",
            "The listing contains inappropriate or prohibited content.",
            "The information appears incomplete, misleading, or suspicious.",
            "The listing appears to be a duplicate.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          A listing being published on AI Jamin does not mean that the property
          has been legally verified or that the seller has been certified as the
          legal owner.
        </p>
      </div>

      {/* 9. Listing Rejection or Removal */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          9. Listing Rejection or Removal
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin reserves the right to reject, suspend, edit, restrict, or
          remove a listing where we reasonably believe that it:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Contains false or misleading information.",
            "Contains fraudulent or suspicious documents.",
            "Uses unauthorized images or content.",
            "Is a duplicate listing.",
            "Has already been sold or is no longer available.",
            "Violates this Listing Policy or our Terms & Conditions.",
            "Violates applicable law.",
            "Creates a risk to users or the platform.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          We may also request additional information or documentation before
          publishing or continuing to display a listing.
        </p>
      </div>

      {/* 10. Duplicate Listings */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          10. Duplicate Listings
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Users should not submit multiple duplicate listings for the same
          property. If the same property is listed multiple times, AI Jamin may
          combine, reject, or remove duplicate listings.
        </p>
      </div>

      {/* 11. Sold or Unavailable Properties */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          11. Sold or Unavailable Properties
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Sellers are responsible for keeping their listings updated. If a
          property is sold, under agreement, no longer available, temporarily
          unavailable, or significantly changed, the seller should update the
          listing or notify AI Jamin. AI Jamin may remove or mark listings as
          unavailable when we become aware that they are no longer active.
        </p>
      </div>

      {/* 12. Prohibited Content */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          12. Prohibited Content
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Listings must not contain:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
          {[
            "Fraudulent information",
            "Fake documents",
            "Misleading claims",
            "Abusive or offensive language",
            "Discriminatory content",
            "Illegal content",
            "Malware or malicious links",
            "Spam or unsolicited advertising",
            "Content unrelated to the property",
            "Personal information of others without permission",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 13. Personal Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          13. Personal Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Do not include unnecessary personal information in property
          descriptions, images, documents, videos, or other listing content. For
          example, avoid publicly displaying:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Aadhaar numbers or PAN numbers",
            "Bank account details or financial information",
            "Passwords or OTPs",
            "Private contact information belonging to another person",
            "Other sensitive personal information",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          AI Jamin may remove or restrict content containing unnecessary
          personal information.
        </p>
      </div>

      {/* 14. Seller Responsibility */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          14. Seller Responsibility
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The seller is solely responsible for:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "The accuracy of the listing.",
            "The authenticity of submitted documents.",
            "Their authority to sell the property.",
            "Negotiating with buyers.",
            "Completing the transaction.",
            "Completing required legal and government procedures.",
            "Paying applicable taxes, duties, registration fees, and other charges.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          AI Jamin does not guarantee that a listing will receive enquiries or
          result in a successful transaction.
        </p>
      </div>

      {/* 15. Buyer Responsibility */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          15. Buyer Responsibility
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Buyers should conduct independent due diligence before purchasing any
          property listed on AI Jamin. This may include verifying:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Ownership and Title clarity",
            "7/12 records and 8A records",
            "Land classification and NA status",
            "Encumbrances, mortgages, and Litigation",
            "Government restrictions and acquisition status",
            "Survey and measurement details",
            "Road access and physical approach",
            "Taxes, dues, and required permissions/approvals",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          Buyers should consult appropriate legal, financial, land/revenue, or
          other qualified professionals where necessary.
        </p>
      </div>

      {/* 16. No Guarantee of Transaction */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          16. No Guarantee of Transaction
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin is a marketplace that facilitates connections between users.
          We do not guarantee:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "That a property will be sold.",
            "That a buyer will purchase a property.",
            "That information provided by a user is completely accurate.",
            "That a seller has a clear title.",
            "That a property is free from disputes.",
            "That a transaction will be completed.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          Any agreement or transaction between a buyer and seller is entered
          into at their own responsibility.
        </p>
      </div>

      {/* 17. Free Listings & No Brokerage */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          17. Free Listings &amp; No Brokerage
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin currently allows users to list properties without:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Listing fees",
            "Subscription charges",
            "Brokerage or commission on the transaction",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="my-4 p-4 rounded-xl bg-blue-50/70 border-l-4 border-[#1D5CA9] text-sm text-[#0C1A2E] leading-relaxed">
          However, users remain responsible for any government charges, taxes,
          registration fees, legal fees, professional fees, or other costs
          associated with their property transaction.
        </div>
      </div>

      {/* 18. Reporting a Listing */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          18. Reporting a Listing
        </h2>
        <p className="text-gray-600 leading-relaxed">
          If you believe that a listing contains incorrect, fraudulent,
          misleading, or inappropriate information, you can report it to AI
          Jamin. When reporting a listing, provide as much relevant information
          as possible so that we can review the concern.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <a
            href="mailto:info@aijamin.in?subject=Report%20Listing"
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
            href="https://wa.me/919512722011?text=Hello%20AI%20Jamin%2C%20I%20want%20to%20report%20a%20listing"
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
        <p className="text-xs text-gray-500 pt-1">
          AI Jamin may investigate reported listings and take appropriate action
          where necessary.
        </p>
      </div>

      {/* 19. Changes to the Listing Policy */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          19. Changes to the Listing Policy
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may update this Listing Policy from time to time to reflect
          changes in our platform, services, legal requirements, or listing
          practices. The latest version will be published on this page with the
          applicable Last Updated date.
        </p>
      </div>

      {/* 20. Contact Us */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          20. Contact Us
        </h2>
        <p className="text-gray-600 leading-relaxed">
          If you have questions regarding this Listing Policy or a listing on AI
          Jamin, contact us:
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
