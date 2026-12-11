"use client";

import React, { useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";

interface ContactFormProps {
  selectedService?: string;
  onServiceChange?: (service: string) => void;
}

const SERVICE_OPTIONS = [
  "Website Creation or Updates",
  "Custom App Development",
  "Art & AI Education Content",
  "Ongoing Support & Maintenance",
  "Other Custom Inquiry",
];

export function ContactForm({ selectedService, onServiceChange }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: SERVICE_OPTIONS[0],
    budget: "NPR 10k - NPR 25k",
    timeline: "1 - 3 months",
    message: "",
  });

  const activeProjectType =
    selectedService && SERVICE_OPTIONS.includes(selectedService)
      ? selectedService
      : formData.projectType;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailtoLink, setMailtoLink] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "projectType" && onServiceChange) {
      onServiceChange(value);
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitStatus("error");
      setErrorMessage("Please fill in your name, email address, and project message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setSubmitStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    const inquiryId = "inq_" + Math.random().toString(36).substring(2, 15);
    const path = `inquiries/${inquiryId}`;

    try {
      const docData = {
        id: inquiryId,
        name: trimmedName,
        email: trimmedEmail,
        projectType: activeProjectType,
        budget: formData.budget,
        timeline: formData.timeline,
        message: trimmedMessage,
        status: "pending",
        createdAt: serverTimestamp(),
      };

      await setDoc(doc(db, "inquiries", inquiryId), docData);

      const mailtoSubject = `[Himpower Project Inquiry] From ${trimmedName}`;
      const mailtoBody =
        `Hello Himpower Team,\n\nI submitted a new project inquiry on your website:\n\n` +
        `-----------------------------------------\n` +
        `Name: ${trimmedName}\n` +
        `Email: ${trimmedEmail}\n` +
        `Service Needed: ${activeProjectType}\n` +
        `Estimated Budget: ${formData.budget}\n` +
        `Desired Timeline: ${formData.timeline}\n` +
        `-----------------------------------------\n\n` +
        `Details:\n` +
        `${trimmedMessage}\n\n` +
        `-----------------------------------------\n` +
        `Record ID: ${inquiryId}\n`;

      const generatedMailto = `mailto:himpower2025@gmail.com?subject=${encodeURIComponent(
        mailtoSubject
      )}&body=${encodeURIComponent(mailtoBody)}`;
      setMailtoLink(generatedMailto);
      setSubmitStatus("success");

      setFormData({
        name: "",
        email: "",
        projectType: SERVICE_OPTIONS[0],
        budget: "NPR 10k - NPR 25k",
        timeline: "1 - 3 months",
        message: "",
      });

      try {
        if (typeof window !== "undefined") {
          window.location.href = generatedMailto;
        }
      } catch (err) {
        console.warn("Mail client auto-open skipped:", err);
      }
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage("Could not send right now. Please try again or email himpower2025@gmail.com directly.");
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (formattedErr) {
        if (formattedErr instanceof Error) {
          console.error("Diagnostic error summary:", formattedErr.message);
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-8 lg:p-10">
      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">Tell us about your project</h3>
      <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
        Share what you want to build, update, or learn—we will reply soon.
      </p>

      {submitStatus === "success" && (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <p className="text-sm font-bold">Request received</p>
          <p className="mt-1 text-sm leading-relaxed text-emerald-800">
            Thank you for contacting Himpower. Your project details have been saved safely.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-emerald-800">
            If your email app did not open automatically, you can send a direct copy below:
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {mailtoLink && (
              <a
                href={mailtoLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
              >
                Send Email Copy
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmitStatus("idle");
                setMailtoLink("");
              }}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Send another message
            </button>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
          <p className="text-sm font-bold">Could not submit</p>
          <p className="mt-1 text-xs leading-relaxed text-rose-800">{errorMessage}</p>
        </div>
      )}

      {submitStatus !== "success" && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="name-input" className="block text-xs font-bold text-slate-700">
              Your Name *
            </label>
            <input
              id="name-input"
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Sarah Kim"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            <div>
              <label htmlFor="email-input" className="block text-xs font-bold text-slate-700">
                Email Address *
              </label>
              <input
                id="email-input"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@organization.com"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="projectType-select" className="block text-xs font-bold text-slate-700">
                What do you need help with?
              </label>
              <select
                id="projectType-select"
                name="projectType"
                value={activeProjectType}
                onChange={handleChange}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-white text-slate-900">
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            <div>
              <label htmlFor="budget-select" className="block text-xs font-bold text-slate-700">
                Estimated Budget
              </label>
              <select
                id="budget-select"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
              >
                <option value="Under NPR 10k">Under NPR 10,000</option>
                <option value="NPR 10k - NPR 25k">NPR 10,000 - NPR 25,000</option>
                <option value="NPR 25k - NPR 50k">NPR 25,000 - NPR 50,000</option>
                <option value="NPR 50k+">NPR 50,000+</option>
              </select>
            </div>

            <div>
              <label htmlFor="timeline-select" className="block text-xs font-bold text-slate-700">
                Desired Timeline
              </label>
              <select
                id="timeline-select"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
              >
                <option value="Less than 1 month">Less than 1 month</option>
                <option value="1 - 3 months">1 to 3 months</option>
                <option value="3 - 6 months">3 to 6 months</option>
                <option value="Ongoing">Ongoing support or classes</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message-textarea" className="block text-xs font-bold text-slate-700">
              Project or class details *
            </label>
            <textarea
              id="message-textarea"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us if you need a new or updated website, a custom app, or an Art or AI class..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <button
            id="submit-proposal-btn"
            type="submit"
            disabled={isSubmitting}
            className="mt-2 min-h-[48px] w-full cursor-pointer rounded-lg bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send Project Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
