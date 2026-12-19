import { useState } from "react";
import { Link } from "@tanstack/react-router";
import Header from "../Layouts/Header";
import Footer from "./Footer";
import { CheckIcon, MinusIcon } from "@heroicons/react/24/solid";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

// ─── Plan data ────────────────────────────────────────────────────────────────

const plans = [
  {
    name: "Basic",
    badge: null,
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: "Perfect for small offices and single-location teams getting started with digital check-ins.",
    cta: "Get Started",
    ctaHref: "/signup" as const,
    featured: false,
    features: [
      "Up to 100 visitors / month",
      "Digital check-in kiosk",
      "Host email notifications",
      "Visitor log & history",
      "Basic badge printing",
      "1 location",
      "Email support",
    ],
  },
  {
    name: "Premium",
    badge: "Most Popular",
    monthlyPrice: 79,
    yearlyPrice: 63,
    description: "Designed for growing businesses that need advanced workflows, integrations, and multi-location support.",
    cta: "Get Started",
    ctaHref: "/signup" as const,
    featured: true,
    features: [
      "Unlimited visitors",
      "Everything in Basic",
      "Pre-registration & invites",
      "SMS & Slack notifications",
      "Custom check-in workflows",
      "ID verification",
      "Up to 5 locations",
      "Analytics dashboard",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    badge: null,
    monthlyPrice: null,
    yearlyPrice: null,
    description: "For large organisations that need custom SLAs, dedicated onboarding, and enterprise-grade security.",
    cta: "Contact Sales",
    ctaHref: "/contact" as const,
    featured: false,
    features: [
      "Unlimited everything",
      "Everything in Premium",
      "SSO / SAML integration",
      "Custom data retention",
      "Dedicated onboarding",
      "SLA guarantee",
      "Unlimited locations",
      "Custom integrations",
      "24/7 dedicated support",
    ],
  },
];

// ─── Comparison table ─────────────────────────────────────────────────────────

const tableFeatures = [
  { label: "Visitors per month",       basic: "100",         premium: "Unlimited",  enterprise: "Unlimited" },
  { label: "Locations",                basic: "1",           premium: "Up to 5",    enterprise: "Unlimited" },
  { label: "Digital check-in kiosk",   basic: true,          premium: true,         enterprise: true },
  { label: "Pre-registration & invites",basic: false,        premium: true,         enterprise: true },
  { label: "Host notifications",       basic: "Email only",  premium: "Email, SMS, Slack", enterprise: "Email, SMS, Slack" },
  { label: "ID verification",          basic: false,         premium: true,         enterprise: true },
  { label: "Custom workflows",         basic: false,         premium: true,         enterprise: true },
  { label: "Analytics dashboard",      basic: false,         premium: true,         enterprise: true },
  { label: "SSO / SAML",               basic: false,         premium: false,        enterprise: true },
  { label: "Custom integrations",      basic: false,         premium: false,        enterprise: true },
  { label: "SLA guarantee",            basic: false,         premium: false,        enterprise: true },
  { label: "Support",                  basic: "Email",       premium: "Priority email", enterprise: "24/7 dedicated" },
];

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const faqs = [
  {
    question: "Can I change my plan later?",
    answer: "Yes. You can upgrade or downgrade at any time from your account settings. Upgrades take effect immediately; downgrades take effect at the end of your current billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes. Every new account starts with a 14-day free trial of the Premium plan — no credit card required.",
  },
  {
    question: "What counts as a 'visitor'?",
    answer: "A visitor is any person who checks in through Gately in a given calendar month. Pre-registered guests who don't show up are not counted.",
  },
  {
    question: "How does yearly billing work?",
    answer: "When you choose yearly billing you pay for 12 months upfront and receive roughly 20% off compared to the monthly rate. You can cancel at any time but refunds are not issued for unused months.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards. Enterprise customers can also pay by bank transfer or purchase order.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function CellValue({ value }: { value: boolean | string }) {
  if (value === true)
    return <CheckIcon className="mx-auto w-5 h-5 text-emerald-400" />;
  if (value === false)
    return <MinusIcon className="mx-auto w-4 h-4 text-gray-600" />;
  return <span className="text-sm text-gray-300">{value}</span>;
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-sm font-medium text-white group-hover:text-emerald-300 transition-colors">
          {question}
        </span>
        <ChevronDownIcon
          className={`flex-shrink-0 w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="pb-5 text-sm text-gray-400 leading-relaxed pr-8">
          {answer}
        </p>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <Header />

      <div className="bg-gray-900 border-r border-white/5 min-h-screen flex flex-col justify-between">
        <div className="relative isolate pt-12 overflow-hidden">

          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-emerald-600/5 blur-3xl" />
          </div>

          {/* ── Hero ── */}
          <section className="pt-24 pb-16 text-center px-6">
            <span className="inline-block mb-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-widest uppercase">
              Pricing
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Simple, transparent pricing
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-400">
              No hidden fees. No per-visitor surprises. Pick the plan that fits your team and scale as you grow.
            </p>

            {/* Billing toggle */}
            <div className="mt-8 inline-flex items-center gap-3 bg-gray-800/60 border border-white/10 rounded-full px-2 py-1.5">
              <button
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  !yearly
                    ? "bg-emerald-600 text-white shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  yearly
                    ? "bg-emerald-600 text-white shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Yearly
                <span className="ml-2 text-xs font-semibold text-emerald-300">
                  –20%
                </span>
              </button>
            </div>
          </section>

          {/* ── Pricing cards ── */}
          <section className="pb-24 px-6">
            <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    plan.featured
                      ? "bg-gradient-to-b from-emerald-950/80 to-gray-900 border-emerald-600/50 shadow-[0_0_40px_-8px_rgba(16,185,129,0.25)]"
                      : "bg-gray-800/40 border-white/10 hover:border-white/20"
                  }`}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-block px-4 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold tracking-wide shadow-lg">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col flex-1 p-8">
                    {/* Plan name */}
                    <p className={`text-sm font-semibold uppercase tracking-widest ${plan.featured ? "text-emerald-400" : "text-gray-400"}`}>
                      {plan.name}
                    </p>

                    {/* Price */}
                    <div className="mt-4 flex items-end gap-1">
                      {plan.monthlyPrice !== null ? (
                        <>
                          <span className="text-4xl font-bold text-white">
                            ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                          </span>
                          <span className="text-gray-400 text-sm mb-1.5">/mo</span>
                        </>
                      ) : (
                        <span className="text-4xl font-bold text-white">Custom</span>
                      )}
                    </div>
                    {yearly && plan.yearlyPrice !== null && (
                      <p className="mt-1 text-xs text-emerald-400">
                        Billed ${plan.yearlyPrice * 12} / year
                      </p>
                    )}

                    {/* Description */}
                    <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Divider */}
                    <div className={`my-6 border-t ${plan.featured ? "border-emerald-800/40" : "border-white/5"}`} />

                    {/* Features */}
                    <ul className="flex-1 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckIcon className={`flex-shrink-0 mt-0.5 w-4 h-4 ${plan.featured ? "text-emerald-400" : "text-gray-500"}`} />
                          <span className="text-sm text-gray-300">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      to={plan.ctaHref}
                      className={`mt-8 block w-full text-center rounded-lg py-3 text-sm font-semibold transition-all duration-200 ${
                        plan.featured
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/40"
                          : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
                      }`}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Comparison table ── */}
          <section className="pb-24 px-6">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Compare plans
                </h2>
                <p className="mt-2 text-gray-400 text-sm">
                  A full breakdown of what's included in each tier.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-gray-800/60">
                      <th scope="col" className="text-left py-4 px-6 text-gray-400 font-medium w-1/2">
                        Feature
                      </th>
                      {plans.map((p) => (
                        <th
                          key={p.name}
                          scope="col"
                          className={`py-4 px-4 font-semibold text-center ${p.featured ? "text-emerald-400" : "text-white"}`}
                        >
                          {p.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableFeatures.map((row, i) => (
                      <tr
                        key={row.label}
                        className={`border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.02] ${
                          i % 2 === 0 ? "bg-transparent" : "bg-white/[0.015]"
                        }`}
                      >
                        <th scope="row" className="py-3.5 px-6 text-gray-300 text-left font-normal">{row.label}</th>
                        <td className="py-3.5 px-4 text-center">
                          <CellValue value={row.basic} />
                        </td>
                        <td className="py-3.5 px-4 text-center bg-emerald-950/20">
                          <CellValue value={row.premium} />
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <CellValue value={row.enterprise} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ── FAQ ── */}
          <section className="pb-32 px-6">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Frequently asked questions
                </h2>
                <p className="mt-2 text-gray-400 text-sm">
                  Still have questions?{" "}
                  <Link to="/contact" className="text-emerald-400 hover:text-emerald-300 underline transition-colors">
                    Reach out to our team.
                  </Link>
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-gray-800/30 px-6 divide-y divide-white/5">
                {faqs.map((faq) => (
                  <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>
          </section>

        </div>
        <Footer />
      </div>
    </>
  );
}
