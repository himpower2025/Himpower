"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StudioImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function StudioImage({
  src,
  alt,
  fallbackLabel,
  className = "",
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-100 px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-display text-sm font-bold text-blue-700">
          H
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1376}
      height={768}
      sizes="(max-width: 1024px) 100vw, 50vw"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`aspect-video w-full rounded-xl object-cover ${className}`}
    />
  );
}

type WebsiteIndustryId = "schools" | "publishers" | "travel" | "any";
type AppProductId = "pos" | "eps-topik" | "sound-shepherd" | "class-bridge" | "custom";
type EducationTrackId = "art" | "ai";

const WEBSITE_INDUSTRIES: Record<
  WebsiteIndustryId,
  {
    label: string;
    headline: string;
    summary: string;
    deliverables: string[];
  }
> = {
  schools: {
    label: "Schools",
    headline: "Friendly websites for students and parents",
    summary:
      "We build and update school websites so families can easily check schedules, news, and admissions on any phone or computer.",
    deliverables: [
      "Admissions & class pages",
      "News & event calendars",
      "Easy-to-read phone layouts",
      "Fast seasonal updates",
    ],
  },
  publishers: {
    label: "Publishers",
    headline: "Clean book pages that show every title clearly",
    summary:
      "We build publisher websites that show off new books, authors, and reading guides—and we keep them fresh whenever new books come out.",
    deliverables: [
      "Easy-to-browse book lists",
      "Author & series pages",
      "Downloadable sample pages",
      "Quick new-book updates",
    ],
  },
  travel: {
    label: "Travel Agencies",
    headline: "Bright trip pages that help people book faster",
    summary:
      "We build travel websites with clear trip plans, photos, and quick contact forms so travelers can plan and book with ease.",
    deliverables: [
      "Photo-rich tour pages",
      "Simple day-by-day trip plans",
      "Direct booking & question forms",
      "Regular seasonal updates",
    ],
  },
  any: {
    label: "Any Business",
    headline: "Custom websites built or updated for your exact work",
    summary:
      "Using what we learned from schools, publishers, and travel sites, we build new websites and update existing ones for shops, local teams, and any business.",
    deliverables: [
      "Brand-new sites from scratch",
      "Fresh updates for older sites",
      "Works smoothly on every screen",
      "Built around your business goals",
    ],
  },
};

const APP_PRODUCTS: Record<
  AppProductId,
  {
    name: string;
    category: string;
    headline: string;
    summary: string;
    highlights: string[];
  }
> = {
  pos: {
    name: "POS",
    category: "In Development · Store App",
    headline: "Fast checkout and daily sales tracking",
    summary:
      "A simple store checkout app we are building for shops and cafes to handle orders, receipts, and stock without slow menus.",
    highlights: [
      "Quick tap-to-pay checkout",
      "Easy stock & item tracking",
      "Clear daily sales totals",
    ],
  },
  "eps-topik": {
    name: "EPS-TOPIK",
    category: "In Development · Study App",
    headline: "Simple Korean exam practice for workers",
    summary:
      "A study app we are building to help learners practice reading, listening, and work words for the Korean EPS-TOPIK test.",
    highlights: [
      "Mock tests like the real exam",
      "Listening & word practice",
      "Easy daily study tracking",
    ],
  },
  "sound-shepherd": {
    name: "Sound Shepherd",
    category: "In Development · Audio App",
    headline: "Clean, easy audio playing and organizing",
    summary:
      "An audio app we are building to keep recordings, talks, and playlists neatly organized and smooth to play anytime.",
    highlights: [
      "Simple, clean audio player",
      "Organized playlists & folders",
      "Smooth listening on phones",
    ],
  },
  "class-bridge": {
    name: "Class Bridge",
    category: "In Development · School App",
    headline: "One place for teachers and students to connect",
    summary:
      "A school app we are building so teachers can share class notices, homework, and schedules with students in seconds.",
    highlights: [
      "Fast class announcements",
      "Shared homework & files",
      "Easy teacher-student messages",
    ],
  },
  custom: {
    name: "Your Custom App",
    category: "Made to Order",
    headline: "We build apps directly for what you need",
    summary:
      "Have a special idea for your business, school, or team? Tell us what problem you want to solve, and we will build a custom app for you.",
    highlights: [
      "Designed directly for your requests",
      "Easy to use on phones and tablets",
      "Ongoing updates as you grow",
    ],
  },
};

const EDUCATION_TRACKS: Record<
  EducationTrackId,
  {
    label: string;
    headline: string;
    summary: string;
    topics: string[];
  }
> = {
  art: {
    label: "Art Education",
    headline: "Drawing, color, and hands-on art projects",
    summary:
      "We write easy-to-follow Art lessons and teach classes directly—helping learners draw, use color well, and share their ideas.",
    topics: [
      "Colors, shapes & basic drawing",
      "Step-by-step creative projects",
      "Fun visual storytelling",
      "Lesson plans for teachers & schools",
    ],
  },
  ai: {
    label: "AI Education",
    headline: "Simple AI skills for school, work, and daily life",
    summary:
      "We create clear AI lessons and teach classes that explain how AI works in plain words and show how to use AI tools safely.",
    topics: [
      "How AI works in plain English",
      "Hands-on projects with AI tools",
      "Safe & smart everyday AI habits",
      "Classes for students & teams",
    ],
  },
};

interface ServiceShowcaseProps {
  onSelectService?: (serviceLabel: string) => void;
}

export function ServiceShowcase({ onSelectService }: ServiceShowcaseProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<WebsiteIndustryId>("schools");
  const [selectedApp, setSelectedApp] = useState<AppProductId>("pos");
  const [selectedTrack, setSelectedTrack] = useState<EducationTrackId>("art");

  const activeIndustry = WEBSITE_INDUSTRIES[selectedIndustry];
  const activeApp = APP_PRODUCTS[selectedApp];
  const activeTrack = EDUCATION_TRACKS[selectedTrack];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 01. WEBSITES */}
      <section id="websites" className="scroll-mt-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Visual side */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-websites-craft.jpg"
                  alt="Website examples for schools, publishers, travel agencies, and other businesses"
                  fallbackLabel="Websites Built & Updated for Any Business"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500">
                New websites · Redesigns · Ongoing updates for any field
              </p>
            </div>

            {/* Content & Interactive Industry Switcher */}
            <div className="lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                01 · Websites &amp; Updates
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Websites built and updated for any kind of business.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We have built and updated sites for schools, publishers, and travel agencies. Using that real experience, we can create or refresh a website for any company or team.
              </p>

              {/* Interactive Industry Tabs */}
              <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4" role="tablist" aria-label="Website examples">
                {(Object.keys(WEBSITE_INDUSTRIES) as WebsiteIndustryId[]).map((key) => {
                  const isActive = selectedIndustry === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedIndustry(key)}
                      className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition whitespace-nowrap ${
                        isActive
                          ? "bg-blue-700 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {WEBSITE_INDUSTRIES[key].label}
                    </button>
                  );
                })}
              </div>

              {/* Active Industry Details */}
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h3 className="text-base font-bold text-slate-900">
                  {activeIndustry.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeIndustry.summary}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {activeIndustry.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onSelectService && (
                <div className="mt-6">
                  <a
                    href="#contact"
                    onClick={() => onSelectService("Website Creation or Updates")}
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800"
                  >
                    Ask us to build or update your website
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 02. APP DEVELOPMENT */}
      <section id="apps" className="scroll-mt-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Content & Interactive App Selector */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                02 · App Development
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Apps we are building now—plus custom apps made for your needs.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We are building POS, EPS-TOPIK, Sound Shepherd, and Class Bridge right now. Need a different app? We listen to your exact request and build one directly for you.
              </p>

              {/* App Switcher Buttons */}
              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Himpower apps">
                {(Object.keys(APP_PRODUCTS) as AppProductId[]).map((appKey) => {
                  const isActive = selectedApp === appKey;
                  return (
                    <button
                      key={appKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedApp(appKey)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left transition ${
                        isActive
                          ? "border-teal-700 bg-teal-700 text-white shadow-sm"
                          : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      <div className="text-sm font-bold leading-tight whitespace-nowrap">
                        {APP_PRODUCTS[appKey].name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected App Details */}
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeApp.name}
                  </h3>
                  <span className="text-xs font-semibold text-teal-700">
                    {activeApp.category}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {activeApp.headline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeApp.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {activeApp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onSelectService && (
                <div className="mt-6">
                  <a
                    href="#contact"
                    onClick={() => onSelectService("Custom App Development")}
                    className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800"
                  >
                    Tell us about the app you want to build
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              )}
            </div>

            {/* Visual side */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-apps-ecosystem.jpg"
                  alt="Mobile and tablet apps including POS, EPS-TOPIK, Sound Shepherd, and Class Bridge"
                  fallbackLabel="POS · EPS-TOPIK · Sound Shepherd · Class Bridge · Custom Apps"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500">
                In development: POS, EPS-TOPIK, Sound Shepherd, Class Bridge — plus custom builds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. EDUCATIONAL CONTENT (ART & AI) */}
      <section id="education" className="scroll-mt-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Visual side */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-education-art-ai.jpg"
                  alt="Art studio tools alongside an AI learning tablet"
                  fallbackLabel="Art Education & AI Education Classes"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500">
                Lesson writing · Direct teaching · Hands-on workshops
              </p>
            </div>

            {/* Content & Art / AI Track Switcher */}
            <div className="lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                03 · Educational Content &amp; Teaching
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Clear lessons and hands-on classes in Art and AI.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We write easy-to-understand study guides and teach Art and AI classes directly—helping students and teams learn step by step.
              </p>

              {/* Track Toggle */}
              <div className="mt-6 grid grid-cols-2 gap-3" role="tablist" aria-label="Education subjects">
                {(Object.keys(EDUCATION_TRACKS) as EducationTrackId[]).map((trackKey) => {
                  const isActive = selectedTrack === trackKey;
                  return (
                    <button
                      key={trackKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTrack(trackKey)}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-left transition ${
                        isActive
                          ? "border-amber-700 bg-amber-700 text-white shadow-sm"
                          : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      <div className="text-sm font-bold">
                        {EDUCATION_TRACKS[trackKey].label}
                      </div>
                      <div
                        className={`mt-0.5 text-xs ${
                          isActive ? "text-amber-100" : "text-slate-500"
                        }`}
                      >
                        Lessons &amp; Classes
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Track Preview */}
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h3 className="text-base font-bold text-slate-900">
                  {activeTrack.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeTrack.summary}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {activeTrack.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onSelectService && (
                <div className="mt-6">
                  <a
                    href="#contact"
                    onClick={() => onSelectService("Art & AI Education Content")}
                    className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800"
                  >
                    Ask about Art or AI classes &amp; lessons
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
