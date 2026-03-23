import { useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import Header from "../Layouts/Header";
import Footer from "./Footer";
import {
  ChatBubbleLeftRightIcon,
  BuildingOffice2Icon,
  PlayCircleIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import "./Contact.css";

const helpOptions = [
  {
    icon: ChatBubbleLeftRightIcon,
    title: "Get technical support",
    link: "Contact support",
    href: "mailto:support@gately.app",
  },
  {
    icon: EnvelopeIcon,
    title: "Send us an email",
    link: "support@gately.app",
    href: "mailto:support@gately.app",
  },
  {
    icon: BuildingOffice2Icon,
    title: "Join our community",
    link: "Visit Discord",
    href: "https://discord.gg/f2dC4CJK8d",
  },
  {
    icon: PlayCircleIcon,
    title: "See Gately in action",
    link: "Get a demo",
    href: "https://github.com/RamiAwar/dataline",
  },
];

const fieldCls =
  "w-full rounded-lg bg-gray-900 border border-white/10 px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition";

export default function Contact() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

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
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            First name <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Jane"
                            className={fieldCls}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Last name <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Smith"
                            className={fieldCls}
                          />
                        </div>
                      </div>

                      {/* Business email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Business email <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          className={fieldCls}
                        />
                      </div>

                      {/* Phone number */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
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
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Message
                        </label>
                        <textarea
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
                <div className="bg-gray-800/30 border border-white/10 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl mb-8">
                    Get the help you need
                  </h2>

                  <div className="space-y-4">
                    {helpOptions.map((option) => (
                      <a
                        key={option.title}
                        href={option.href}
                        target={option.href.startsWith("http") ? "_blank" : undefined}
                        rel={option.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-4 p-4 rounded-xl bg-gray-900/60 border border-white/5 hover:border-emerald-500/30 hover:bg-gray-900 transition-all duration-200 group"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                          <option.icon className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {option.title}
                          </p>
                          <p className="text-sm text-emerald-400 group-hover:text-emerald-300 transition-colors mt-0.5">
                            {option.link}
                          </p>
                        </div>
                      </a>
                    ))}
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
