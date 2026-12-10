"use client";

import React, { useState } from "react";
import { AtomLogo } from "@/components/AtomLogo";
import { MailIcon } from "@/components/MailIcon";
import { StudioImage } from "@/components/StudioImage";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { ContactForm } from "@/components/ContactForm";
import { AdminInbox } from "@/components/AdminInbox";
import heroShowcaseImg from "@/assets/images/hero_studio_showcase_1796918005055.jpg";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [showAdminConsole, setShowAdminConsole] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectService = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* TOP BAR: Strict 3-zone header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <AtomLogo size={36} className="h-9 w-9 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight text-slate-950">
              Himpower
            </span>
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#websites"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Websites
            </a>
            <a
              href="#apps"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Apps
            </a>
            <a
              href="#education"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Education
            </a>
            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary CTA + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>

            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              Start a Project
            </a>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { label: "Websites", href: "#websites" },
                { label: "Apps", href: "#apps" },
                { label: "Education", href: "#education" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="studio-grid-bg border-b border-slate-200">
          <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Websites · Custom Apps · Art & AI Education
                </p>

                <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950 text-balance">
                  Websites, custom apps, and Art &amp; AI classes.
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  We build and update websites for any business—backed by real work for schools, publishers, and travel agencies. We are also building apps like POS, EPS-TOPIK, Sound Shepherd, and Class Bridge, making custom apps to order, and teaching Art and AI.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-700 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 whitespace-nowrap"
                  >
                    Start a Project
                  </a>
                  <a
                    href="#websites"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 whitespace-nowrap"
                  >
                    See What We Do
                  </a>
                </div>

                {/* Quick 3-pillar summary strip */}
                <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                  <a href="#websites" className="group block">
                    <div className="text-xs font-bold text-blue-700">01 · Websites</div>
                    <div className="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      New Sites &amp; Updates
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      Schools, publishers, travel &amp; any business
                    </div>
                  </a>

                  <a href="#apps" className="group block">
                    <div className="text-xs font-bold text-teal-700">02 · Apps</div>
                    <div className="mt-1 text-sm font-bold text-slate-900 group-hover:text-teal-700">
                      Active &amp; Custom Apps
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      POS, EPS-TOPIK, Sound Shepherd, Class Bridge &amp; more
                    </div>
                  </a>

                  <a href="#education" className="group block">
                    <div className="text-xs font-bold text-amber-700">03 · Education</div>
                    <div className="mt-1 text-sm font-bold text-slate-900 group-hover:text-amber-700">
                      Lessons &amp; Classes
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      Art &amp; AI education
                    </div>
                  </a>
                </div>
              </div>

              {/* Hero Studio Visual */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
                  <StudioImage
                    src={heroShowcaseImg}
                    alt="Laptop showing a modern website, smartphone showing a mobile app, and digital art tablet on a clean studio desk"
                    fallbackLabel="Himpower · Websites, Mobile Apps & Art and AI Education"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500">
                  Clear websites, helpful apps, and hands-on Art &amp; AI classes—easy to use on any screen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CORE 3 PILLARS VISUAL SHOWCASE */}
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24">
          <ServiceShowcase onSelectService={handleSelectService} />
        </div>

        {/* HOW WE WORK */}
        <section id="process" className="border-y border-slate-200 bg-white scroll-mt-24">
          <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                How We Work
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl text-balance">
                Easy steps from your first idea to launch.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Share What You Need",
                  desc: "Tell us if you want a website, a custom app, or an Art or AI class. We listen first and make a simple plan.",
                },
                {
                  step: "02",
                  title: "Design & Build",
                  desc: "We build clean pages and apps that look great and work smoothly on phones, tablets, and computers.",
                },
                {
                  step: "03",
                  title: "Update & Teach",
                  desc: "After launch, we keep updating your site or app as your needs grow—and teach Art and AI step by step.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="text-xs font-bold text-blue-700">{item.step}</div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & ADMIN CONSOLE */}
        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Contact Us
                  </div>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                    Need a website, custom app, or Art &amp; AI class?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Send us a short note about what you want to build, update, or learn. We will reply quickly with clear next steps.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Direct Email
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href="mailto:himpower2025@gmail.com"
                      aria-label="Email Himpower"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white transition hover:bg-blue-800"
                    >
                      <MailIcon className="h-5 w-5" />
                    </a>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Himpower Team</div>
                      <a
                        href="mailto:himpower2025@gmail.com"
                        className="text-sm font-medium text-blue-700 hover:underline"
                      >
                        himpower2025@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <p className="text-xs font-medium text-slate-500">
                    Team member? Open the inquiry inbox to manage submissions:
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAdminConsole((prev) => !prev)}
                    className={`mt-2.5 inline-flex cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-xs font-bold transition ${
                      showAdminConsole
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {showAdminConsole ? "Hide Admin Console" : "Open Admin Console"}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  selectedService={selectedService}
                  onServiceChange={handleSelectService}
                />
              </div>
            </div>

            {showAdminConsole && (
              <div className="mt-12 border-t border-slate-200 pt-8">
                <AdminInbox />
              </div>
            )}
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-4 py-8 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-display font-bold text-slate-900">Himpower</div>
            <div className="mt-1 text-xs text-slate-500">
              Websites &amp; Updates for Any Business · Active &amp; Custom Apps · Art &amp; AI Education
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a href="#websites" className="hover:text-slate-950">
              Websites
            </a>
            <a href="#apps" className="hover:text-slate-950">
              Apps
            </a>
            <a href="#education" className="hover:text-slate-950">
              Education
            </a>
            <a href="#contact" className="hover:text-slate-950">
              Contact
            </a>
            <a href="mailto:himpower2025@gmail.com" className="text-blue-700 hover:underline">
              himpower2025@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
