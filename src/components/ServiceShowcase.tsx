"use client";

import React, { useState } from "react";
import Image from "next/image";

type VisualVariant = "hero" | "websites" | "apps" | "education";

interface StudioImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  variant?: VisualVariant;
  className?: string;
  priority?: boolean;
}

function BuiltInIllustration({
  variant,
  alt,
  fallbackLabel,
}: {
  variant: VisualVariant;
  alt: string;
  fallbackLabel: string;
}) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full rounded-xl bg-slate-50"
        role="img"
        aria-label={alt}
      >
        <rect width="800" height="450" rx="16" fill="#F1F5F9" />
        {/* Browser window */}
        <rect x="44" y="48" width="440" height="296" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="44" y="48" width="440" height="36" rx="14" fill="#E2E8F0" />
        <circle cx="70" cy="66" r="5" fill="#94A3B8" />
        <circle cx="88" cy="66" r="5" fill="#94A3B8" />
        <circle cx="106" cy="66" r="5" fill="#94A3B8" />
        <rect x="70" y="108" width="210" height="20" rx="6" fill="#1D4ED8" />
        <rect x="70" y="140" width="320" height="12" rx="4" fill="#CBD5E1" />
        <rect x="70" y="160" width="270" height="12" rx="4" fill="#E2E8F0" />
        <rect x="70" y="198" width="120" height="116" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
        <rect x="206" y="198" width="120" height="116" rx="10" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5" />
        <rect x="342" y="198" width="116" height="116" rx="10" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
        {/* Mobile app card */}
        <rect x="518" y="64" width="180" height="330" rx="22" fill="#0F172A" />
        <rect x="530" y="84" width="156" height="290" rx="14" fill="#FFFFFF" />
        <rect x="546" y="106" width="124" height="58" rx="10" fill="#0F766E" />
        <rect x="546" y="180" width="124" height="44" rx="8" fill="#F1F5F9" />
        <rect x="546" y="236" width="124" height="44" rx="8" fill="#F1F5F9" />
        <rect x="546" y="292" width="124" height="44" rx="8" fill="#EFF6FF" />
        {/* Art palette accent */}
        <circle cx="726" cy="140" r="42" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="716" cy="130" r="7" fill="#1D4ED8" />
        <circle cx="738" cy="128" r="7" fill="#0F766E" />
        <circle cx="734" cy="152" r="7" fill="#B45309" />
        <text x="44" y="422" fill="#475569" fontSize="14" fontWeight="600">
          {fallbackLabel}
        </text>
      </svg>
    );
  }

  if (variant === "websites") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full rounded-xl bg-slate-50"
        role="img"
        aria-label={alt}
      >
        <rect width="800" height="450" rx="16" fill="#EFF6FF" />
        <rect x="64" y="46" width="520" height="340" rx="16" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
        <rect x="64" y="46" width="520" height="40" rx="16" fill="#DBEAFE" />
        <rect x="92" y="110" width="250" height="24" rx="6" fill="#1D4ED8" />
        <rect x="92" y="148" width="420" height="12" rx="4" fill="#CBD5E1" />
        <rect x="92" y="170" width="360" height="12" rx="4" fill="#E2E8F0" />
        <rect x="92" y="206" width="142" height="144" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="252" y="206" width="142" height="144" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="412" y="206" width="142" height="144" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="546" y="136" width="190" height="268" rx="22" fill="#0F172A" />
        <rect x="558" y="156" width="166" height="228" rx="14" fill="#FFFFFF" />
        <rect x="574" y="176" width="134" height="72" rx="8" fill="#1D4ED8" />
        <rect x="574" y="264" width="134" height="28" rx="6" fill="#E2E8F0" />
        <rect x="574" y="304" width="134" height="58" rx="8" fill="#F1F5F9" />
        <text x="64" y="424" fill="#1E3A8A" fontSize="14" fontWeight="600">
          {fallbackLabel}
        </text>
      </svg>
    );
  }

  if (variant === "apps") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full rounded-xl bg-slate-50"
        role="img"
        aria-label={alt}
      >
        <rect width="800" height="450" rx="16" fill="#F0FDFA" />
        <rect x="54" y="64" width="160" height="310" rx="22" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
        <rect x="70" y="90" width="128" height="44" rx="8" fill="#0F766E" />
        <rect x="70" y="148" width="128" height="48" rx="8" fill="#F1F5F9" />
        <rect x="70" y="208" width="128" height="48" rx="8" fill="#F1F5F9" />
        <rect x="70" y="268" width="128" height="74" rx="8" fill="#CCFBF1" />
        <rect x="238" y="46" width="170" height="330" rx="22" fill="#0F172A" />
        <rect x="250" y="66" width="146" height="290" rx="14" fill="#FFFFFF" />
        <rect x="266" y="88" width="114" height="84" rx="10" fill="#14B8A6" />
        <rect x="266" y="188" width="114" height="68" rx="8" fill="#F1F5F9" />
        <rect x="266" y="270" width="114" height="64" rx="8" fill="#F0FDFA" />
        <rect x="434" y="64" width="312" height="310" rx="20" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
        <rect x="458" y="92" width="160" height="20" rx="6" fill="#0F766E" />
        <rect x="458" y="128" width="264" height="100" rx="12" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.5" />
        <rect x="458" y="246" width="124" height="98" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="598" y="246" width="124" height="98" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="54" y="422" fill="#115E59" fontSize="14" fontWeight="600">
          {fallbackLabel}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full rounded-xl bg-slate-50"
      role="img"
      aria-label={alt}
    >
      <rect width="800" height="450" rx="16" fill="#FFFBEB" />
      <rect x="64" y="54" width="320" height="328" rx="18" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
      <circle cx="224" cy="184" r="88" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <circle cx="192" cy="158" r="18" fill="#1D4ED8" />
      <circle cx="256" cy="158" r="18" fill="#0F766E" />
      <circle cx="224" cy="214" r="18" fill="#D97706" />
      <rect x="104" y="298" width="240" height="16" rx="6" fill="#F59E0B" />
      <rect x="128" y="328" width="192" height="12" rx="4" fill="#E2E8F0" />
      <rect x="416" y="54" width="320" height="328" rx="18" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
      <rect x="444" y="86" width="180" height="22" rx="6" fill="#B45309" />
      <rect x="444" y="128" width="264" height="96" rx="12" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.5" />
      <rect x="444" y="244" width="124" height="106" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="584" y="244" width="124" height="106" rx="12" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5" />
      <text x="64" y="422" fill="#92400E" fontSize="14" fontWeight="600">
        {fallbackLabel}
      </text>
    </svg>
  );
}

export function StudioImage({
  src,
  alt,
  fallbackLabel,
  variant = "hero",
  className = "",
  priority = false,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`aspect-video w-full overflow-hidden rounded-xl ${className}`}>
        <BuiltInIllustration
          variant={variant}
          alt={alt}
          fallbackLabel={fallbackLabel}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1376}
      height={768}
      priority={priority}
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
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* 01. WEBSITES */}
      <section id="websites" className="scroll-mt-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10 2xl:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12 2xl:gap-16">
            {/* Visual side */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex-1 overflow-hidden rounded-2xl bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-websites-craft.jpg"
                  alt="Website examples for schools, publishers, travel agencies, and other businesses"
                  fallbackLabel="Websites Built & Updated for Any Business"
                  variant="websites"
                  className="h-full"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500 sm:text-sm">
                New websites · Redesigns · Ongoing updates for any field
              </p>
            </div>

            {/* Content & Interactive Industry Switcher */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="text-sm font-semibold tabular-nums text-blue-700">
                01. Websites &amp; Updates
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl 2xl:text-4xl text-balance">
                Websites built and updated for any kind of business.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                We have built and updated sites for schools, publishers, and travel agencies. Using that real experience, we can create or refresh a website for any company or team.
              </p>

              {/* Interactive Industry Tabs */}
              <div
                className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4"
                role="tablist"
                aria-label="Website examples"
              >
                {(Object.keys(WEBSITE_INDUSTRIES) as WebsiteIndustryId[]).map((key) => {
                  const isActive = selectedIndustry === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedIndustry(key)}
                      className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${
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

              {/* Active Industry Details (no nested bordered card) */}
              <div className="mt-5 rounded-2xl bg-slate-50/80 p-5 sm:p-6">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {activeIndustry.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeIndustry.summary}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {activeIndustry.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span aria-hidden="true" className="font-bold text-blue-700">
                        —
                      </span>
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
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800 hover:underline"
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
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10 2xl:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12 2xl:gap-16">
            {/* Content & Interactive App Selector */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6">
              <div className="text-sm font-semibold tabular-nums text-teal-700">
                02. App Development
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl 2xl:text-4xl text-balance">
                Apps we are building now—plus custom apps made for your needs.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                We are building POS, EPS-TOPIK, Sound Shepherd, and Class Bridge right now. Need a different app? We listen to your exact request and build one directly for you.
              </p>

              {/* App Switcher Buttons */}
              <div
                className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4"
                role="tablist"
                aria-label="Himpower apps"
              >
                {(Object.keys(APP_PRODUCTS) as AppProductId[]).map((appKey) => {
                  const isActive = selectedApp === appKey;
                  return (
                    <button
                      key={appKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedApp(appKey)}
                      className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "bg-teal-700 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {APP_PRODUCTS[appKey].name}
                    </button>
                  );
                })}
              </div>

              {/* Selected App Details */}
              <div className="mt-5 rounded-2xl bg-slate-50/80 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeApp.name}
                  </h3>
                  <span className="text-xs font-semibold text-teal-700">
                    {activeApp.category}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-800 sm:text-base">
                  {activeApp.headline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeApp.summary}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {activeApp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span aria-hidden="true" className="font-bold text-teal-700">
                        —
                      </span>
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
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 hover:underline"
                  >
                    Tell us about the app you want to build
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              )}
            </div>

            {/* Visual side */}
            <div className="order-1 flex flex-col lg:order-2 lg:col-span-6">
              <div className="flex-1 overflow-hidden rounded-2xl bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-apps-ecosystem.jpg"
                  alt="Mobile and tablet apps including POS, EPS-TOPIK, Sound Shepherd, and Class Bridge"
                  fallbackLabel="POS · EPS-TOPIK · Sound Shepherd · Class Bridge · Custom Apps"
                  variant="apps"
                  className="h-full"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500 sm:text-sm">
                In development: POS, EPS-TOPIK, Sound Shepherd, Class Bridge — plus custom builds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. EDUCATIONAL CONTENT (ART & AI) */}
      <section id="education" className="scroll-mt-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10 2xl:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12 2xl:gap-16">
            {/* Visual side */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex-1 overflow-hidden rounded-2xl bg-slate-50 p-2">
                <StudioImage
                  src="/images/pillar-education-art-ai.jpg"
                  alt="Art studio tools alongside an AI learning tablet"
                  fallbackLabel="Art Education & AI Education Classes"
                  variant="education"
                  className="h-full"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500 sm:text-sm">
                Lesson writing · Direct teaching · Hands-on workshops
              </p>
            </div>

            {/* Content & Art / AI Track Switcher */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="text-sm font-semibold tabular-nums text-amber-700">
                03. Educational Content &amp; Teaching
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl 2xl:text-4xl text-balance">
                Clear lessons and hands-on classes in Art and AI.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                We write easy-to-understand study guides and teach Art and AI classes directly—helping students and teams learn step by step.
              </p>

              {/* Track Toggle */}
              <div
                className="mt-6 grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 sm:grid-cols-2"
                role="tablist"
                aria-label="Education subjects"
              >
                {(Object.keys(EDUCATION_TRACKS) as EducationTrackId[]).map((trackKey) => {
                  const isActive = selectedTrack === trackKey;
                  return (
                    <button
                      key={trackKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTrack(trackKey)}
                      className={`min-h-[48px] cursor-pointer rounded-xl px-4 py-3 text-left transition ${
                        isActive
                          ? "bg-amber-700 text-white shadow-sm"
                          : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                      }`}
                    >
                      <div className="text-sm font-bold whitespace-nowrap">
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
              <div className="mt-5 rounded-2xl bg-slate-50/80 p-5 sm:p-6">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {activeTrack.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeTrack.summary}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {activeTrack.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <span aria-hidden="true" className="font-bold text-amber-700">
                        —
                      </span>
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
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800 hover:underline"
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
