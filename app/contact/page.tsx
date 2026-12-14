"use client";

import { useState, FormEvent } from "react";
import { Slide } from "../animation/Slide";
import { FadeIn } from "../animation/FadeIn";
import PageHeading from "@/app/components/shared/PageHeading";
import { BiEnvelope, BiUser, BiBriefcase } from "react-icons/bi";
import {
  HiCheckCircle,
  HiExclamationCircle,
  HiMail,
  HiClock,
  HiLightningBolt,
} from "react-icons/hi";

const inquiryTypes = [
  { value: "freelance", label: "Freelance Project" },
  { value: "fulltime", label: "Full-Time Role" },
  { value: "consultation", label: "Consultation" },
  { value: "collaboration", label: "Collaboration" },
  { value: "speaking", label: "Speaking / Workshop" },
  { value: "other", label: "Other Inquiry" },
];

const SERVICES = [
  "Backend Development (PHP / Laravel / Node.js)",
  "REST API Design & Third-Party Integrations",
  "Database Architecture & Query Optimization",
  "WordPress & WooCommerce Engineering",
  "Technical Architecture Consulting",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    if (!formData.name.trim() || !formData.email.trim() || !formData.inquiryType) {
      setError("Please select an inquiry type and fill in your name and email.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not send message. Please try again.");
      }

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        inquiryType: "",
        budget: "",
        timeline: "",
        message: "",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 border-4 border-ink bg-surface text-ink placeholder:text-muted/70 font-medium focus-visible:border-brand transition-colors duration-150";

  return (
    <main className="flex-1 bg-surface py-16 sm:py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeading
          eyebrow="Start a Conversation"
          title="Let’s Work Together"
          description="Have a project, backend challenge, or full-time role in mind? Tell me what you’re building and I’ll respond within 24–48 hours."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Info & Services */}
          <Slide delay={0.05} className="lg:col-span-5 space-y-6">
            <div className="card-brutal p-6 sm:p-7">
              <h2 className="font-display font-black uppercase tracking-tight text-2xl text-ink mb-6 flex items-center gap-3 border-b-4 border-ink pb-4">
                <span className="w-10 h-10 bg-brand text-white border-2 border-ink flex items-center justify-center shrink-0">
                  <HiMail className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Quick Details</span>
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-surface-cream border-2 border-ink">
                  <HiClock
                    className="w-5 h-5 text-brand mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display font-black uppercase text-sm text-ink">
                      Response Time
                    </p>
                    <p className="text-sm text-muted font-medium">
                      Within 24&ndash;48 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-surface-mint border-2 border-ink">
                  <HiLightningBolt
                    className="w-5 h-5 text-brand mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display font-black uppercase text-sm text-ink">
                      Availability
                    </p>
                    <p className="text-sm text-muted font-medium flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block w-2.5 h-2.5 rounded-full bg-green-600"
                      />
                      <span>Currently open for new projects</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-sky border-4 border-ink shadow-brutal p-6 sm:p-7">
              <h2 className="font-display font-black uppercase tracking-tight text-2xl text-ink mb-5 border-b-4 border-ink pb-3">
                Services
              </h2>
              <ul className="space-y-3">
                {SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 text-sm sm:text-base font-bold text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 mt-2 bg-brand border border-ink shrink-0"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 bg-surface-warm border-4 border-ink shadow-brutal-xs">
              <p className="text-xs font-mono font-bold text-muted leading-relaxed">
                <strong className="text-ink uppercase">Note:</strong>{" "}
                Submissions are rate-limited to prevent spam. You can paste
                project briefs or links directly into any field.
              </p>
            </div>
          </Slide>

          {/* Right Column: Contact Form */}
          <Slide delay={0.1} className="lg:col-span-7">
            <div className="card-brutal p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Live Region for Status Alerts */}
                <div aria-live="polite">
                  {success && (
                    <FadeIn>
                      <div className="p-5 bg-surface-mint border-4 border-ink shadow-brutal-xs flex items-start gap-3 mb-2">
                        <HiCheckCircle
                          className="w-6 h-6 text-green-700 dark:text-green-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display font-black uppercase text-base text-ink">
                            Message Sent
                          </h3>
                          <p className="text-sm text-ink/85 font-medium mt-1">
                            Thanks for reaching out. I&apos;ll review your note
                            and get back to you shortly.
                          </p>
                        </div>
                      </div>
                    </FadeIn>
                  )}

                  {error && (
                    <FadeIn>
                      <div
                        role="alert"
                        className="p-5 bg-brand/10 border-4 border-brand flex items-start gap-3 mb-2"
                      >
                        <HiExclamationCircle
                          className="w-6 h-6 text-brand shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display font-black uppercase text-base text-brand">
                            Could Not Send
                          </h3>
                          <p className="text-sm text-ink font-medium mt-1">
                            {error}
                          </p>
                        </div>
                      </div>
                    </FadeIn>
                  )}
                </div>

                {/* Inquiry Type Selection */}
                <fieldset>
                  <legend className="block font-display font-black uppercase tracking-wider text-xs sm:text-sm text-ink mb-3">
                    What Brings You Here?{" "}
                    <span className="text-brand" aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {inquiryTypes.map((type) => {
                      const active = formData.inquiryType === type.value;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              inquiryType: type.value,
                            }))
                          }
                          className={`p-3.5 border-4 border-ink font-display font-black text-xs uppercase tracking-wider text-center transition-[transform,background-color,color,box-shadow] duration-150 cursor-pointer ${
                            active
                              ? "bg-brand text-white shadow-brutal-xs -translate-y-0.5"
                              : "bg-surface text-ink hover:bg-surface-cream"
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-display font-black uppercase tracking-wider text-xs sm:text-sm text-ink mb-2"
                    >
                      Full Name <span className="text-brand">*</span>
                    </label>
                    <div className="relative">
                      <BiUser
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={`${inputClasses} pl-11`}
                        placeholder="Jane Doe…"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-display font-black uppercase tracking-wider text-xs sm:text-sm text-ink mb-2"
                    >
                      Email Address <span className="text-brand">*</span>
                    </label>
                    <div className="relative">
                      <BiEnvelope
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={`${inputClasses} pl-11`}
                        placeholder="jane@company.com…"
                      />
                    </div>
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="company"
                    className="block font-display font-black uppercase tracking-wider text-xs sm:text-sm text-ink mb-2"
                  >
                    Company / Organization{" "}
                    <span className="font-mono text-xs text-muted normal-case">
                      (Optional)
                    </span>
                  </label>
                  <div className="relative">
                    <BiBriefcase
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleInputChange}
                      className={`${inputClasses} pl-11`}
                      placeholder="Acme Labs…"
                    />
                  </div>
                </div>

                {/* Conditional Budget & Timeline */}
                {(formData.inquiryType === "freelance" ||
                  formData.inquiryType === "fulltime" ||
                  formData.inquiryType === "consultation") && (
                  <div className="grid sm:grid-cols-2 gap-5 p-5 bg-surface-cream border-4 border-ink">
                    <div>
                      <label
                        htmlFor="budget"
                        className="block font-display font-black uppercase tracking-wider text-xs text-ink mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className={`${inputClasses} cursor-pointer`}
                      >
                        <option value="">Select budget…</option>
                        <option value="< $5,000">Less than $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 &ndash; $10,000</option>
                        <option value="$10,000 - $25,000">$10,000 &ndash; $25,000</option>
                        <option value="$25,000 - $50,000">$25,000 &ndash; $50,000</option>
                        <option value="$50,000+">$50,000+</option>
                        <option value="To be discussed">To be discussed</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block font-display font-black uppercase tracking-wider text-xs text-ink mb-2"
                      >
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className={`${inputClasses} cursor-pointer`}
                      >
                        <option value="">Select timeline…</option>
                        <option value="ASAP (< 2 weeks)">
                          ASAP (less than 2 weeks)
                        </option>
                        <option value="1-3 months">1&ndash;3 months</option>
                        <option value="3-6 months">3&ndash;6 months</option>
                        <option value="6+ months">6+ months</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block font-display font-black uppercase tracking-wider text-xs sm:text-sm text-ink mb-2"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`${inputClasses} resize-y`}
                    placeholder="Share your goals, tech stack, or links…"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-brutal-primary w-full px-6 py-4 text-sm sm:text-base cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Sending Message…</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <BiEnvelope className="w-5 h-5" aria-hidden="true" />
                      <span>Send Message</span>
                    </span>
                  )}
                </button>
              </form>
            </div>
          </Slide>
        </div>
      </div>
    </main>
  );
}
