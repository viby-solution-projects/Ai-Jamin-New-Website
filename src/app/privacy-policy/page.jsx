"use client";

import React from "react";
import LegalPageLayout from "@/components/LegalPageLayout";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="August 20, 2026">
      {/* Introduction */}
      <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
        At <strong className="font-semibold text-gray-900">AI Jamin</strong>, we
        respect your privacy and are committed to protecting the personal
        information you provide when using our website and services. This
        Privacy Policy explains what information we collect, why we collect it,
        how we use it, and the choices available to you.
      </p>

      {/* 1. Information We Collect */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          1. Information We Collect
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We may collect information when you create an account, submit a Buy
          Listing, submit a Sell Listing, contact us, or otherwise use our
          platform.
        </p>

        {/* 1.A */}
        <div className="mt-4 space-y-2">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">
            A. Account Information
          </h3>
          <p className="text-gray-600 leading-relaxed">
            When you register using email and password, we may collect:
          </p>
          <ul className="space-y-2 pl-2">
            {[
              "Full name",
              "Email address",
              "Mobile number",
              "City",
              "Password credentials",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="my-4 p-4 rounded-xl bg-blue-50/70 border-l-4 border-[#1D5CA9] text-sm text-[#0C1A2E] leading-relaxed">
            <span className="font-bold text-[#1D5CA9] mr-1.5">Important:</span>
            Your password is stored by AI Jamin in a secure, appropriately
            hashed form. AI Jamin does not store passwords in plain text.
          </div>
        </div>

        {/* 1.B */}
        <div className="mt-6 space-y-2">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">
            B. Google Sign-In
          </h3>
          <p className="text-gray-600 leading-relaxed">
            If you choose to register or sign in using Google, Google may
            provide certain account information to us according to the
            permissions and consent associated with your Google account. This
            may include:
          </p>
          <ul className="space-y-2 pl-2">
            {[
              "Name",
              "Email address",
              "Google account identifier",
              "Profile information made available through the authentication process",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-gray-600 leading-relaxed pt-2">
            We use this information to create and manage your AI Jamin account
            and provide authentication services.
          </p>
        </div>
      </div>

      {/* 2. Information Collected Through Buy Listings */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          2. Information Collected Through Buy Listings
        </h2>
        <p className="text-gray-600 leading-relaxed">
          If you submit a land requirement through our Buy Listing form, we may
          collect:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "State, District, Taluka and Villages",
            "Land type and Purpose",
            "Your specific land requirements",
            "Optional voice recording",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          This information may be used to understand your requirements and
          connect you with relevant property opportunities.
        </p>
      </div>

      {/* 3. Information Collected Through Sell Listings */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          3. Information Collected Through Sell Listings
        </h2>
        <p className="text-gray-600 leading-relaxed">
          If you submit a property through our Sell Listing form, we may
          collect:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            {
              title: "Property information",
              desc: "State, District, Taluka, Village, Land type, Price unit, Price amount, and Additional property details.",
            },
            {
              title: "Property media",
              desc: "Property photographs and Property videos.",
            },
            {
              title: "Documents",
              desc: "7/12 documents and other documents uploaded by you.",
            },
            {
              title: "Location",
              desc: "Google Maps link or property location information.",
            },
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>
                <strong className="font-semibold text-gray-900">
                  {item.title}:{" "}
                </strong>
                {item.desc}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          This information is used to create and manage your property listing.
        </p>
      </div>

      {/* 4. Contact Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          4. Contact Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          When you contact AI Jamin, we may collect information such as:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Name",
            "Mobile number",
            "Email address",
            "City",
            "Message or enquiry details",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          We use this information to respond to your inquiry and provide
          support.
        </p>
      </div>

      {/* 5. Automatically Collected Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          5. Automatically Collected Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          When you use AI Jamin, certain technical information may be collected
          automatically, such as:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "IP address",
            "Browser type and Device type",
            "Operating system",
            "Pages visited, Date and time of access",
            "Referring website",
            "Basic website usage and interaction metrics",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          We may use this information for security, analytics, performance
          monitoring, and improving the platform.
        </p>
      </div>

      {/* 6. How We Use Your Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          6. How We Use Your Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We may use collected information to:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Create and manage your account.",
            "Authenticate users.",
            "Publish and manage property listings.",
            "Process Buy Listing requirements.",
            "Connect buyers and sellers.",
            "Respond to enquiries and provide customer support.",
            "Improve our website and services.",
            "Detect and prevent fraud or misuse.",
            "Maintain website security.",
            "Analyze website usage and user engagement.",
            "Communicate important service-related information.",
            "Comply with applicable legal obligations.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 7. Property Information Visibility */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          7. Property Information Visibility
        </h2>
        <p className="text-gray-600 leading-relaxed">
          When you submit a Sell Listing, certain property information may be
          displayed publicly on AI Jamin. This may include information such as:
          Property location, Land type, Price, Area/details, Images, Videos,
          Property description, and other information included in the listing.
        </p>
        <div className="my-4 p-4 rounded-xl bg-amber-50/80 border-l-4 border-amber-500 text-sm text-amber-950 leading-relaxed">
          <span className="font-bold text-amber-900 mr-1.5">Note:</span>
          You should not upload sensitive personal information or documents
          containing unnecessary personal details unless required for the
          listing process. Where a document contains sensitive or unnecessary
          personal data, users should consider whether it needs to be uploaded
          and avoid sharing information that is not necessary for the intended
          purpose.
        </div>
      </div>

      {/* 8. Sharing of Information */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          8. Sharing of Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We may share information where reasonably necessary with:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Buyers and sellers using the platform.",
            "Service providers helping us operate the website.",
            "Hosting and cloud infrastructure providers.",
            "Authentication providers such as Google.",
            "Analytics and security service providers.",
            "Professional advisers where necessary.",
            "Government authorities or law-enforcement agencies where legally required.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 font-medium leading-relaxed pt-2">
          We do not intend to sell your personal information as a standalone
          commercial product.
        </p>
      </div>

      {/* 9. Data Security */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          9. Data Security
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We use reasonable technical and organizational measures designed to
          protect personal information against unauthorized access, alteration,
          disclosure, misuse, or destruction. However, no internet-based system
          can be guaranteed to be completely secure. You are also responsible
          for keeping your account credentials confidential.
        </p>
      </div>

      {/* 10. Data Retention */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          10. Data Retention
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We retain personal information for as long as reasonably necessary to:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Provide our services.",
            "Maintain your account.",
            "Maintain property listings.",
            "Meet legitimate business requirements.",
            "Resolve disputes and prevent fraud.",
            "Comply with applicable legal obligations.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          When information is no longer required, we may delete, anonymize, or
          securely dispose of it, subject to applicable legal and operational
          requirements.
        </p>
      </div>

      {/* 11. Your Rights and Choices */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          11. Your Rights and Choices
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Subject to applicable law, you may have rights relating to your
          personal information, including rights to:
        </p>
        <ul className="space-y-2 pl-2">
          {[
            "Request information about your personal data.",
            "Request correction of inaccurate information.",
            "Request deletion of personal information where applicable.",
            "Withdraw consent where processing is based on consent.",
            "Raise a complaint regarding processing of your personal information.",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start text-gray-600">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1D5CA9] mt-2.5 mr-3 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed pt-2">
          The DPDP framework provides rights and obligations around
          personal-data processing, and the applicable implementation provisions
          should be reflected in the final version of this policy and your
          actual product flows.
        </p>
        <p className="text-gray-600 leading-relaxed">
          To exercise applicable rights or raise a privacy concern, contact:{" "}
          <a
            href="mailto:info@aijamin.in"
            className="text-[#1D5CA9] font-semibold hover:underline"
          >
            info@aijamin.in
          </a>
        </p>
      </div>

      {/* 12. Cookies */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          12. Cookies
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may use cookies and similar technologies to keep users signed
          in, remember preferences, improve website functionality, understand
          website usage, and improve performance and security.
        </p>
        <p className="text-gray-600 leading-relaxed">
          You may be able to control cookies through your browser settings. Some
          website functionality may not work properly if certain cookies are
          disabled.
        </p>
      </div>

      {/* 13. Third-Party Links */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          13. Third-Party Links
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin may contain links to government websites and other
          third-party websites. We are not responsible for the privacy practices
          or content of those external websites. Please review their respective
          privacy policies before providing personal information.
        </p>
      </div>

      {/* 14. Children's Privacy */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          14. Children&apos;s Privacy
        </h2>
        <p className="text-gray-600 leading-relaxed">
          AI Jamin is intended for users who are legally capable of using the
          platform and entering into relevant transactions. We do not knowingly
          seek to collect personal information from children in violation of
          applicable law.
        </p>
      </div>

      {/* 15. Changes to This Privacy Policy */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          15. Changes to This Privacy Policy
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We may update this Privacy Policy from time to time. The latest
          version will always be published on this page with the updated date.
        </p>
      </div>

      {/* 16. Contact Us */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          16. Contact Us
        </h2>
        <p className="text-gray-600 leading-relaxed">
          If you have questions, concerns, or requests regarding this Privacy
          Policy, feel free to reach out to us:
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
