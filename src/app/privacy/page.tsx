import type { Metadata } from "next";
import Link from "next/link";
import { AtomLogo } from "@/components/AtomLogo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Himpower collects, uses, stores, and protects your information when you visit our website or send a project inquiry.",
};

const CONTAINER_CLASS =
  "mx-auto w-full max-w-[1800px] px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20";

const SECTIONS = [
  {
    number: "01.",
    title: "What Information We Collect",
    body: [
      "You can browse the Himpower website without creating an account or giving us personal details.",
      "We only collect personal information that you choose to send us through our Contact / Project Inquiry form or by email. This includes your name, email address, the service you are interested in, your estimated budget, your desired timeline, and any project or class details you write in your message.",
    ],
  },
  {
    number: "02.",
    title: "How We Use Your Information",
    body: [
      "We use the information you share strictly to read your inquiry, reply to your questions, prepare project or class proposals, and communicate with you about work you request.",
      "We do not sell, rent, or trade your personal information to advertisers or third parties.",
    ],
  },
  {
    number: "03.",
    title: "How We Store & Protect Your Data",
    body: [
      "Project inquiries submitted through our form are stored securely using Google Firebase (Cloud Firestore) so our team can track and respond to your request. Access to submitted inquiries is restricted to authorized Himpower administrators.",
      "Our website may also use standard hosting and technical logs (such as basic browser or server request information) solely to keep the site fast, reliable, and secure.",
    ],
  },
  {
    number: "04.",
    title: "Children & School Inquiries",
    body: [
      "Because Himpower works with schools and provides Art and AI education, we care deeply about student privacy. This website is intended for adults, parents, teachers, and organizations.",
      "If a student under 16 wishes to ask about a class or project, a parent, guardian, or school staff member should submit the inquiry on their behalf.",
    ],
  },
  {
    number: "05.",
    title: "Your Choices & Data Rights",
    body: [
      "You are always in control of your information. At any time, you may contact us to ask what details we hold from your inquiry, request a correction, or ask us to permanently delete your message and contact details.",
      "To make a request, simply email us at himpower2025@gmail.com and we will handle it promptly.",
    ],
  },
  {
    number: "06.",
    title: "Third-Party Services & Links",
    body: [
      "We rely on trusted infrastructure providers (such as Google Firebase for inquiry storage and our web hosting provider) to run this site safely. If we link to an external website, that site has its own privacy policy that we encourage you to review.",
    ],
  },
  {
    number: "07.",
    title: "Updates to This Policy",
    body: [
      "We may update this Privacy Policy from time to time as our websites, apps, or educational services grow. Whenever we make changes, we will update the date at the top of this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      {/* TOP BAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div
          className={`${CONTAINER_CLASS} flex items-center justify-between gap-4 py-3 sm:py-3.5 lg:gap-8`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <AtomLogo size={34} className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="font-display text-lg font-bold tracking-tight text-slate-950">
              Himpower
            </span>
          </Link>

          <nav
            aria-label="Legal Navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            <Link
              href="/#websites"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950 hover:underline hover:underline-offset-4"
            >
              Websites
            </Link>
            <Link
              href="/#apps"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950 hover:underline hover:underline-offset-4"
            >
              Apps
            </Link>
            <Link
              href="/#education"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950 hover:underline hover:underline-offset-4"
            >
              Education
            </Link>
            <Link
              href="/terms"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950 hover:underline hover:underline-offset-4"
            >
              Terms of Service
            </Link>
          </nav>

          <Link
            href="/"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* PAGE HEADER */}
        <section className="studio-grid-bg border-b border-slate-200">
          <div className={`${CONTAINER_CLASS} py-12 sm:py-16`}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-blue-700">
                Legal · Privacy Policy
              </p>
              <h1 className="mt-2 text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 text-balance">
                Privacy Policy
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                This page explains in plain English what information Himpower collects when you visit our website or send us a message, and how we keep it safe.
              </p>
              <p className="mt-3 text-xs font-medium text-slate-500">
                Last updated: December 2026 · Contact: himpower2025@gmail.com
              </p>
            </div>
          </div>
        </section>

        {/* POLICY CONTENT */}
        <section className={`${CONTAINER_CLASS} py-12 sm:py-16`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Quick Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
                <h2 className="text-base font-bold text-slate-900">
                  Quick Summary
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>We only collect details you enter in our contact form or email us.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>We never sell or share your personal details for advertising.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>You can email us anytime to update or delete your inquiry data.</span>
                  </li>
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-500">
                    Questions about privacy?
                  </p>
                  <a
                    href="mailto:himpower2025@gmail.com"
                    className="mt-1 inline-block text-sm font-semibold text-blue-700 hover:underline"
                  >
                    himpower2025@gmail.com
                  </a>
                </div>
              </div>
            </aside>

            {/* Full Clauses */}
            <div className="space-y-6 lg:col-span-8">
              {SECTIONS.map((section) => (
                <article
                  key={section.number}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="text-xs font-bold tabular-nums text-blue-700">
                    {section.number}
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-slate-900">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div
          className={`${CONTAINER_CLASS} flex flex-col gap-4 py-8 text-sm md:flex-row md:items-center md:justify-between`}
        >
          <div>
            <div className="font-display font-bold text-slate-900">Himpower</div>
            <div className="mt-1 text-xs text-slate-500">
              © 2026 Himpower. All rights reserved.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <Link href="/" className="hover:text-slate-950 hover:underline">
              Home
            </Link>
            <Link href="/privacy" className="font-semibold text-slate-950 underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-950 hover:underline">
              Terms of Service
            </Link>
            <a href="mailto:himpower2025@gmail.com" className="text-blue-700 hover:underline">
              himpower2025@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
