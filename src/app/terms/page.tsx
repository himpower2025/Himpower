import type { Metadata } from "next";
import Link from "next/link";
import { AtomLogo } from "@/components/AtomLogo";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Clear, plain-English Terms of Service for visiting the Himpower website and requesting websites, apps, or Art and AI education.",
};

const CONTAINER_CLASS =
  "mx-auto w-full max-w-[1800px] px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20";

const SECTIONS = [
  {
    number: "01.",
    title: "Using This Website",
    body: [
      "Welcome to Himpower. By visiting or using this website, you agree to follow these Terms of Service and our Privacy Policy.",
      "If you do not agree with any part of these terms, please stop using the website.",
    ],
  },
  {
    number: "02.",
    title: "Services & Separate Project Agreements",
    body: [
      "This website introduces the work Himpower offers: building and updating websites, developing custom apps, and creating or teaching Art and AI educational programs.",
      "Sending a message through our contact form does not create a binding contract. Specific project scope, pricing, timelines, payment terms, and delivery schedules are always confirmed in a separate written agreement before paid work begins.",
    ],
  },
  {
    number: "03.",
    title: "Apps Currently in Development",
    body: [
      "Some apps featured on this website—including POS, EPS-TOPIK, Sound Shepherd, and Class Bridge—are actively in development. Descriptions, features, screenshots, and release plans may change as we build and improve them.",
      "When individual apps launch publicly, they may include their own app-specific terms or privacy notices.",
    ],
  },
  {
    number: "04.",
    title: "Responsible Use",
    body: [
      "When using our website or contact form, you agree to provide truthful contact information and not to send spam, harmful code, or abusive content.",
      "You also agree not to disrupt, scrape, or attempt unauthorized access to our website, admin console, or connected databases.",
    ],
  },
  {
    number: "05.",
    title: "Intellectual Property & Content Ownership",
    body: [
      "All original text, design layouts, logos, graphics, and lesson samples published on this website belong to Himpower unless stated otherwise. Please do not copy, resell, or redistribute our site materials without written permission.",
      "Ownership of custom websites, custom apps, or custom educational materials created for a client is clearly defined in that client's written project agreement.",
    ],
  },
  {
    number: "06.",
    title: "External Links & Third-Party Tools",
    body: [
      "Our website may link to external sites or open your email app to contact us. Himpower is not responsible for the content, availability, or policies of third-party websites or software.",
    ],
  },
  {
    number: "07.",
    title: "Disclaimer & Limitation of Liability",
    body: [
      "We do our best to keep all information on this website clear, helpful, and up to date, and to keep the website online without interruption. However, the website is provided on an \"as is\" basis without warranties of any kind.",
      "To the fullest extent allowed by applicable law, Himpower is not responsible for indirect or incidental damages resulting from your use of, or inability to use, this informational website.",
    ],
  },
  {
    number: "08.",
    title: "Changes to These Terms & Contact",
    body: [
      "We may update these Terms of Service as our services evolve. Continuing to use the website after an update means you accept the updated terms.",
      "If you have any questions about these terms, please contact us at himpower2025@gmail.com.",
    ],
  },
];

export default function TermsOfServicePage() {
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
              href="/privacy"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950 hover:underline hover:underline-offset-4"
            >
              Privacy Policy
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
                Legal · Terms of Service
              </p>
              <h1 className="mt-2 text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 text-balance">
                Terms of Service
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Simple, clear rules for using the Himpower website and contacting us about websites, custom apps, and Art &amp; AI classes.
              </p>
              <p className="mt-3 text-xs font-medium text-slate-500">
                Last updated: December 2026 · Contact: himpower2025@gmail.com
              </p>
            </div>
          </div>
        </section>

        {/* TERMS CONTENT */}
        <section className={`${CONTAINER_CLASS} py-12 sm:py-16`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Quick Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
                <h2 className="text-base font-bold text-slate-900">
                  Key Points
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>Contacting us starts a conversation; paid projects always use a separate written agreement.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>Apps in development may evolve before public launch.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-blue-700">
                      —
                    </span>
                    <span>Please respect our site content and use our inquiry form honestly.</span>
                  </li>
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-500">
                    Questions about these terms?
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
            <Link href="/privacy" className="hover:text-slate-950 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-semibold text-slate-950 underline underline-offset-4">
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
