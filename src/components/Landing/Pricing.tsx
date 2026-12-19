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
    description:
      "Perfect for small offices and single-location teams getting started with digital check-ins.",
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
    description:
      "Designed for growing businesses that need advanced workflows, integrations, and multi-location support.",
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
    description:
      "For large organisations that need custom SLAs, dedicated onboarding, and enterprise-grade security.",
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
  {
    label: "Visitors per month",
    basic: "100",
    premium: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    label: "Locations",
    basic: "1",
    premium: "Up to 5",
    enterprise: "Unlimited",
  },
  {
    label: "Digital check-in kiosk",
    basic: true,
    premium: true,
    enterprise: true,
  },
  {
    label: "Pre-registration & invites",
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    label: "Host notifications",
    basic: "Email only",
    premium: "Email, SMS, Slack",
    enterprise: "Email, SMS, Slack",
  },
  { label: "ID verification", basic: false, premium: true, enterprise: true },
  { label: "Custom workflows", basic: false, premium: true, enterprise: true },
  {
    label: "Analytics dashboard",
    basic: false,
    premium: true,
    enterprise: true,
  },
  { label: "SSO / SAML", basic: false, premium: false, enterprise: true },
  {
    label: "Custom integrations",
    basic: false,
    premium: false,
    enterprise: true,
  },
  { label: "SLA guarantee", basic: false, premium: false, enterprise: true },
  {
    label: "Support",
    basic: "Email",
    premium: "Priority email",
    enterprise: "24/7 dedicated",
  },
];

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const faqs = [
  {
    question: "Can I change my plan later?",
    answer:
      "Yes. You can upgrade or downgrade at any time from your account settings. Upgrades take effect immediately; downgrades take effect at the end of your current billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. Every new account starts with a 14-day free trial of the Premium plan — no credit card required.",
  },
  {
    question: "What counts as a 'visitor'?",
    answer:
      "A visitor is any person who checks in through Gately in a given calendar month. Pre-registered guests who don't show up are not counted.",
  },
  {
    question: "How does yearly billing work?",
    answer:
      "When you choose yearly billing you pay for 12 months upfront and receive roughly 20% off compared to the monthly rate. You can cancel at any time but refunds are not issued for unused months.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards. Enterprise customers can also pay by bank transfer or purchase order.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function CellValue({ value }: { value: boolean | string }) {
  if (value === true)
    return <CheckIcon className="mx-auto h-5 w-5 text-emerald-400" />;
  if (value === false)
    return <MinusIcon className="mx-auto h-4 w-4 text-gray-600" />;
  return <span className="text-sm text-gray-300">{value}</span>;
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm font-medium text-white transition-colors group-hover:text-emerald-300">
          {question}
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="pb-5 pr-8 text-sm leading-relaxed text-gray-400">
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

      <div className="flex min-h-screen flex-col justify-between bg-gray-900">
        <div className="relative isolate overflow-hidden pt-12">
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-600/5 blur-3xl" />
          </div>

          {/* ── Hero ── */}
          <section className="px-6 pb-16 pt-24 text-center">
            <span className="mb-4 inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Pricing
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Simple, transparent pricing
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
              No hidden fees. No per-visitor surprises. Pick the plan that fits
              your team and scale as you grow.
            </p>

            {/* Billing toggle */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-gray-800/60 px-2 py-1.5">
              <button
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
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
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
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
          <section className="px-6 pb-24">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    plan.featured
                      ? "border-emerald-600/50 bg-gradient-to-b from-emerald-950/80 to-gray-900 shadow-[0_0_40px_-8px_rgba(16,185,129,0.25)]"
                      : "border-white/10 bg-gray-800/40 hover:border-white/20"
                  }`}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-block rounded-full bg-emerald-500 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-lg">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-8">
                    {/* Plan name */}
                    <p
                      className={`text-sm font-semibold uppercase tracking-widest ${plan.featured ? "text-emerald-400" : "text-gray-400"}`}
                    >
                      {plan.name}
                    </p>

                    {/* Price */}
                    <div className="mt-4 flex items-end gap-1">
                      {plan.monthlyPrice !== null ? (
                        <>
                          <span className="text-4xl font-bold text-white">
                            ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                          </span>
                          <span className="mb-1.5 text-sm text-gray-400">
                            /mo
                          </span>
                        </>
                      ) : (
                        <span className="text-4xl font-bold text-white">
                          Custom
                        </span>
                      )}
                    </div>
                    {yearly && plan.yearlyPrice !== null && (
                      <p className="mt-1 text-xs text-emerald-400">
                        Billed ${plan.yearlyPrice * 12} / year
                      </p>
                    )}

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">
                      {plan.description}
                    </p>

                    {/* Divider */}
                    <div
                      className={`my-6 border-t ${plan.featured ? "border-emerald-800/40" : "border-white/5"}`}
                    />

                    {/* Features */}
                    <ul className="flex-1 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckIcon
                            className={`mt-0.5 h-4 w-4 flex-shrink-0 ${plan.featured ? "text-emerald-400" : "text-gray-500"}`}
                          />
                          <span className="text-sm text-gray-300">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      to={plan.ctaHref}
                      className={`mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold transition-all duration-200 ${
                        plan.featured
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/40 hover:bg-emerald-500"
                          : "border border-white/10 bg-white/5 text-white hover:border-white/20 hover:bg-white/10"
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
          <section className="px-6 pb-24">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Compare plans
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  A full breakdown of what's included in each tier.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-gray-800/60">
                      <th
                        scope="col"
                        className="w-1/2 px-6 py-4 text-left font-medium text-gray-400"
                      >
                        Feature
                      </th>
                      {plans.map((p) => (
                        <th
                          key={p.name}
                          scope="col"
                          className={`px-4 py-4 text-center font-semibold ${p.featured ? "text-emerald-400" : "text-white"}`}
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
                        className={`border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.02] ${
                          i % 2 === 0 ? "bg-transparent" : "bg-white/[0.015]"
                        }`}
                      >
                        <th
                          scope="row"
                          className="px-6 py-3.5 text-left font-normal text-gray-300"
                        >
                          {row.label}
                        </th>
                        <td className="px-4 py-3.5 text-center">
                          <CellValue value={row.basic} />
                        </td>
                        <td className="bg-emerald-950/20 px-4 py-3.5 text-center">
                          <CellValue value={row.premium} />
                        </td>
                        <td className="px-4 py-3.5 text-center">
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
          <section className="px-6 pb-32">
            <div className="mx-auto max-w-3xl">
              <div className="mb-10 text-center">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Frequently asked questions
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Still have questions?{" "}
                  <Link
                    to="/contact"
                    className="text-emerald-400 underline transition-colors hover:text-emerald-300"
                  >
                    Reach out to our team.
                  </Link>
                </p>
              </div>

              <div className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-gray-800/30 px-6">
                {faqs.map((faq) => (
                  <FaqItem
                    key={faq.question}
                    question={faq.question}
                    answer={faq.answer}
                  />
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
