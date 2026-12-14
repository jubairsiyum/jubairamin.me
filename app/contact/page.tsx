"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiEnvelope, BiMap, BiTime, BiCheckCircle, BiErrorCircle } from "react-icons/bi";
import { Reveal } from "@/app/animation/MotionPrimitives";
import PageHeading from "../components/shared/PageHeading";
import Social from "../components/shared/Social";

const INQUIRY_TYPES = [
  "Laravel / PHP / MySQL Enterprise System",
  "AI Automation & LLM Integration",
  "Full-Stack Web Application (Next.js / React / Vue)",
  "Full-Time Role (Tech Lead / Full-Stack / AI Engineer)",
  "Cloud, DevSecOps & Email Infrastructure",
  "WordPress / WooCommerce Platform",
  "Technical Consulting / Other",
];

const BUDGET_RANGES = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "To be discussed",
];

const TIMELINES = [
  "Immediate (within 2 weeks)",
  "1 – 2 months",
  "3+ months",
  "Flexible / Exploring",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: INQUIRY_TYPES[0],
    budget: "",
    timeline: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you for reaching out!");
      setFormData({
        name: "",
        email: "",
        company: "",
        inquiryType: INQUIRY_TYPES[0],
        budget: "",
        timeline: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please email hi@jubairamin.pro directly."
      );
    }
  }

  return (
    <main className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
      <PageHeading
        eyebrow="Contact"
        title="Let's build something dependable"
        description="Have a Full-Stack platform, LAMPP/MySQL architecture challenge, cloud migration, or AI automation workflow in mind? Send a message and I'll reply within 24 hours."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <Reveal immediate direction="up" distance={16} delay={0.1} className="lg:col-span-7 min-w-0">
          <section className="card-surface rounded-lg p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-bold text-ink">
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-bold text-ink">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="block text-sm font-bold text-ink">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-type" className="block text-sm font-bold text-ink">
                    Project Focus <span className="text-accent">*</span>
                  </label>
                  <select
                    id="contact-type"
                    name="inquiryType"
                    required
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-budget" className="block text-sm font-bold text-ink">
                    Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="">Select a range (optional)</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-timeline" className="block text-sm font-bold text-ink">
                    Target Timeline
                  </label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                  >
                    <option value="">Select timeline (optional)</option>
                    {TIMELINES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-bold text-ink">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share a brief overview of your goals, current tech stack, and key outcomes you're aiming for…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-md border-2 border-outline bg-canvas text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors resize-y"
                />
              </div>

              <div aria-live="polite">
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-start gap-2.5 rounded-md border-2 border-emerald-600 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-800 dark:text-emerald-300"
                    >
                      <BiCheckCircle className="text-lg shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feedback}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      key="contact-error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-start gap-2.5 rounded-md border-2 border-accent bg-accent-soft p-4 text-sm font-medium text-accent"
                    >
                      <BiErrorCircle className="text-lg shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 rounded-md btn-primary disabled:opacity-60 text-sm font-bold cursor-pointer"
              >
                {status === "submitting" ? "Sending message…" : "Send Message"}
              </button>
            </form>
          </section>
        </Reveal>

        {/* Direct Details Sidebar */}
        <Reveal immediate direction="left" distance={18} delay={0.16} className="lg:col-span-5 min-w-0">
          <aside className="space-y-6">
            <div className="card-surface rounded-lg p-6 space-y-5">
              <h2 className="font-display text-lg font-extrabold text-ink pb-3 border-b-2 border-outline">
                Direct Contact
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <BiEnvelope className="text-lg text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-ink-muted">Email</p>
                    <a
                      href="mailto:hi@jubairamin.pro"
                      className="font-mono font-bold text-ink hover:text-accent transition-colors"
                    >
                      hi@jubairamin.pro
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BiMap className="text-lg text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-ink-muted">Location</p>
                    <p className="text-ink-secondary">Dhaka, Bangladesh (Working globally)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BiTime className="text-lg text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-ink-muted">Response Window</p>
                    <p className="text-ink-secondary">Typically within 24 hours (UTC+6)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-surface rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-outline">
                <h2 className="font-display text-lg font-extrabold text-ink">
                  Availability &amp; Tracks
                </h2>
                <span className="px-2 py-0.5 rounded-sm border border-outline bg-emerald-700 text-white font-mono text-xs font-bold">
                  Open
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-ink-secondary">
                {[
                  "Full-Time Roles: Laravel Tech Lead, Full-Stack or AI Engineer",
                  "Freelance Builds: Direct or Upwork/Fiverr engagements",
                  "Overlap: Friendly async + live overlap with EU, UK & Asia",
                  "Response: Guaranteed reply within 24 hours",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface rounded-lg p-6 space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                Elsewhere
              </h2>
              <Social type="social" limit={6} />
            </div>
          </aside>
        </Reveal>
      </div>
    </main>
  );
}
