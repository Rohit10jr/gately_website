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

      <div className="bg-gray-900 border-r border-white/5 min-h-screen flex flex-col justify-between">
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
                    className="text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    support@gately.app
                  </a>{" "}
                  or submit the form below.
                </p>
              </div>

              {/* Two-column layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

                {/* Left — Contact form */}
                <div className="bg-gray-800/50 border border-white/10 rounded-2xl p-8">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                        <EnvelopeIcon className="w-7 h-7 text-emerald-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white mb-2">
                        Message received
                      </h2>
                      <p className="text-gray-400">
                        Thanks for reaching out. We'll get back to you within
                        one business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">

                      {/* First + Last name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={firstNameId} className="block text-sm font-medium text-gray-300 mb-1">
                            First name <span className="text-emerald-400">*</span>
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
                          <label htmlFor={lastNameId} className="block text-sm font-medium text-gray-300 mb-1">
                            Last name <span className="text-emerald-400">*</span>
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
                        <label htmlFor={emailId} className="block text-sm font-medium text-gray-300 mb-1">
                          Business email <span className="text-emerald-400">*</span>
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
                        <label htmlFor={phoneId} className="block text-sm font-medium text-gray-300 mb-1">
                          Phone number
                        </label>
                        <div className="gately-phone-wrapper rounded-lg border border-white/10 transition focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-transparent">
                          <PhoneInput
                            defaultCountry="us"
                            value={phone}
                            onChange={setPhone}
                            className="gately-phone-input"
                            inputClassName="gately-phone-input__input"
                            placeholder="Your number here"
                            inputProps={{ id: phoneId, name: "phone", autoComplete: "tel" }}
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor={messageId} className="block text-sm font-medium text-gray-300 mb-1">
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
                        className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 text-sm transition-colors duration-200"
                      >
                        Send message
                      </button>
                    </form>
                  )}
                </div>

                {/* Right — Help panel */}
                <div className="relative rounded-2xl overflow-hidden flex flex-col bg-gradient-to-br from-emerald-950/70 via-gray-900 to-gray-900 border border-emerald-900/40">
                  {/* Decorative glow */}
                  <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-emerald-700/10 blur-2xl" />

                  <div className="relative z-10 flex flex-col flex-1 p-8">
                    {/* Header */}
                    <div className="mb-8">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
                        <EnvelopeIcon className="w-3.5 h-3.5" />
                        Support
                      </span>
                      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl leading-snug">
                        We're here whenever<br />you need us.
                      </h2>
                      <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                        Whether you're setting up for the first time or scaling across locations — our team and resources have you covered.
                      </p>
                    </div>

                    {/* Help options */}
                    <div className="flex flex-col gap-3 flex-1">
                      {helpOptions.map((option) => (
                        <a
                          key={option.title}
                          href={option.href}
                          target={option.href.startsWith("http") ? "_blank" : undefined}
                          rel={option.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-emerald-950/60 hover:border-emerald-800/50 transition-all duration-200"
                        >
                          <div className="flex-shrink-0 mt-0.5 w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                            <option.icon className="w-[18px] h-[18px] text-emerald-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white">
                              {option.title}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                              {option.description}
                            </p>
                            <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-emerald-400 group-hover:text-emerald-300 transition-colors">
                              {option.link}
                              <ArrowRightIcon className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>

                    {/* Bottom trust strip */}
                    <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <p className="text-xs text-gray-500">
                        Average response time <span className="text-gray-300 font-medium">under 4 hours</span> · Mon – Fri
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
