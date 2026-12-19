import { useId, useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import Header from "../Layouts/Header";
import Footer from "./Footer";
import {
  ChatBubbleLeftRightIcon,
  PlayCircleIcon,
  EnvelopeIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import "./Contact.css";

const helpOptions = [
  {
    icon: PlayCircleIcon,
    title: "Book a live demo",
    description: "See Gately in action with a personalised 20-min walkthrough.",
    link: "Schedule a demo",
    href: "mailto:support@gately.app?subject=Demo%20request",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: "Chat with support",
    description: "Our team is on hand. Average first response under 4 hours.",
    link: "Open a support ticket",
    href: "mailto:support@gately.app",
  },
];

const fieldCls =
  "w-full rounded-lg bg-gray-900 border border-white/10 px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition";

export default function Contact() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const id = useId();
  const firstNameId = `${id}-first-name`;
  const lastNameId = `${id}-last-name`;
  const emailId = `${id}-email`;
  const phoneId = `${id}-phone`;
  const messageId = `${id}-message`;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Header />

      <div className="flex min-h-screen flex-col justify-between bg-gray-900">
        <div className="relative isolate pt-12">
          <div className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {/* Page heading */}
              <div className="mb-12">
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Talk to our team
                </h1>
                <p className="mt-4 text-lg text-gray-400">
                  Want to know more? Contact us at{" "}
                  <a
                    href="mailto:support@gately.app"
                    className="text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    support@gately.app
                  </a>{" "}
                  or submit the form below.
                </p>
              </div>

              {/* Two-column layout */}
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
                {/* Left — Contact form */}
                <div className="rounded-2xl border border-white/10 bg-gray-800/50 p-8">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
                        <EnvelopeIcon className="h-7 w-7 text-emerald-400" />
                      </div>
                      <h2 className="mb-2 text-xl font-semibold text-white">
                        Thanks for reaching out
                      </h2>
                      <p className="text-gray-400">
                        This is a demo form, so your message wasn't sent
                        anywhere.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* First + Last name */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={firstNameId}
                            className="mb-1 block text-sm font-medium text-gray-300"
                          >
                            First name{" "}
                            <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            id={firstNameId}
                            name="firstName"
                            type="text"
                            autoComplete="given-name"
                            required
                            placeholder="Jane"
                            className={fieldCls}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={lastNameId}
                            className="mb-1 block text-sm font-medium text-gray-300"
                          >
                            Last name{" "}
                            <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            id={lastNameId}
                            name="lastName"
                            type="text"
                            autoComplete="family-name"
                            required
                            placeholder="Smith"
                            className={fieldCls}
                          />
                        </div>
                      </div>

                      {/* Business email */}
                      <div>
                        <label
                          htmlFor={emailId}
                          className="mb-1 block text-sm font-medium text-gray-300"
                        >
                          Business email{" "}
                          <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          id={emailId}
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="jane@company.com"
                          className={fieldCls}
                        />
                      </div>

                      {/* Phone number */}
                      <div>
                        <label
                          htmlFor={phoneId}
                          className="mb-1 block text-sm font-medium text-gray-300"
                        >
                          Phone number
                        </label>
                        <div className="gately-phone-wrapper rounded-lg border border-white/10 transition focus-within:border-transparent focus-within:ring-2 focus-within:ring-emerald-500">
                          <PhoneInput
                            defaultCountry="us"
                            value={phone}
                            onChange={setPhone}
                            className="gately-phone-input"
                            inputClassName="gately-phone-input__input"
                            placeholder="Your number here"
                            inputProps={{
                              id: phoneId,
                              name: "phone",
                              autoComplete: "tel",
                            }}
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor={messageId}
                          className="mb-1 block text-sm font-medium text-gray-300"
                        >
                          Message
                        </label>
                        <textarea
                          id={messageId}
                          name="message"
                          rows={4}
                          placeholder="How can we help you?"
                          className={`${fieldCls} resize-none`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-emerald-500"
                      >
                        Send message
                      </button>
                    </form>
                  )}
                </div>

                {/* Right — Help panel */}
                <div className="relative flex flex-col overflow-hidden rounded-2xl border border-emerald-900/40 bg-gradient-to-br from-emerald-950/70 via-gray-900 to-gray-900">
                  {/* Decorative glow */}
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-emerald-700/10 blur-2xl" />

                  <div className="relative z-10 flex flex-1 flex-col p-8">
                    {/* Header */}
                    <div className="mb-8">
                      <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
                        <EnvelopeIcon className="h-3.5 w-3.5" />
                        Support
                      </span>
                      <h2 className="text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                        We're here whenever
                        <br />
                        you need us.
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-gray-400">
                        Whether you're setting up for the first time or scaling
                        across locations — our team and resources have you
                        covered.
                      </p>
                    </div>

                    {/* Help options */}
                    <div className="flex flex-1 flex-col gap-3">
                      {helpOptions.map((option) => (
                        <a
                          key={option.title}
                          href={option.href}
                          target={
                            option.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            option.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="group flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-200 hover:border-emerald-800/50 hover:bg-emerald-950/60"
                        >
                          <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 transition-colors group-hover:bg-emerald-500/20">
                            <option.icon className="h-[18px] w-[18px] text-emerald-400" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-white">
                              {option.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-gray-400">
                              {option.description}
                            </p>
                            <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 transition-colors group-hover:text-emerald-300">
                              {option.link}
                              <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>

                    {/* Bottom trust strip */}
                    <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-6">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      <p className="text-xs text-gray-500">
                        Average response time{" "}
                        <span className="font-medium text-gray-300">
                          under 4 hours
                        </span>{" "}
                        · Mon – Fri
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
