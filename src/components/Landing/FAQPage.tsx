import { useState } from "react";
import { Link } from "@tanstack/react-router";
import Header from "@components/Layouts/Header";
import Footer from "./Footer";
import {
  ChevronDownIcon,
  UserGroupIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  CogIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSection {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  faqs: FAQ[];
}

const faqSections: FAQSection[] = [
  {
    id: "visitor-management",
    title: "Visitor Management",
    description:
      "Everything about managing visitors, check-ins, and workflows.",
    icon: UserGroupIcon,
    faqs: [
      {
        question: "How are visitor check-ins handled?",
        answer:
          "Visitors can check in using a digital kiosk, QR code, or tablet-based interface. The process captures visitor details, notifies the host instantly, and logs the visit automatically — no paper needed.",
      },
      {
        question: "Can I track visitors in real time?",
        answer:
          "Yes. You get a live dashboard showing who is currently on-site, when they arrived, who they are visiting, and their expected departure time. Full visit history is also available for auditing.",
      },
      {
        question: "Does Gately support pre-registration?",
        answer:
          "Absolutely. Hosts can pre-register visitors ahead of time. The visitor receives an email or SMS with a QR code they can scan on arrival for instant check-in — no waiting at reception.",
      },
      {
        question: "Can visitors sign documents like NDAs during check-in?",
        answer:
          "Yes. You can configure custom workflows that require visitors to review and sign digital agreements (such as NDAs, safety waivers, or health declarations) before completing their check-in.",
      },
      {
        question: "Is there support for multiple locations?",
        answer:
          "Yes. Gately supports multi-site deployments from a single admin dashboard. Each location can have its own check-in flow, branding, and notification rules while sharing a centralised visitor log.",
      },
    ],
  },
  {
    id: "plans-pricing",
    title: "Plans & Pricing",
    description: "Billing, plan features, and upgrade options.",
    icon: CreditCardIcon,
    faqs: [
      {
        question: "What plans does Gately offer?",
        answer:
          "We offer three plans: Basic (for small offices getting started), Premium (for growing businesses with advanced features), and Enterprise (for large organisations needing custom integrations, SLA guarantees, and dedicated support).",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes. All new accounts start with a 14-day free trial of the Premium plan — no credit card required. At the end of the trial you can continue on Premium, downgrade to Basic, or upgrade to Enterprise.",
      },
      {
        question: "Can I change my plan at any time?",
        answer:
          "Yes. You can upgrade or downgrade at any time from your billing settings. Upgrades take effect immediately, and downgrades take effect at the end of your current billing cycle.",
      },
      {
        question: "Do you offer annual billing?",
        answer:
          "Yes. Annual billing is available on all paid plans and saves you roughly 20% compared to monthly billing. You can switch between monthly and annual at any time.",
      },
    ],
  },
  {
    id: "security-compliance",
    title: "Safety, Security & Compliance",
    description: "Data protection, privacy, and regulatory compliance.",
    icon: ShieldCheckIcon,
    faqs: [
      {
        question: "How is visitor data kept secure?",
        answer:
          "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We follow industry-standard security practices and conduct regular security audits.",
      },
      {
        question: "Is Gately GDPR compliant?",
        answer:
          "Yes. Gately is designed with privacy-first principles. We provide tools for data export, deletion, consent management, and retention policies to help your organisation meet GDPR and other data protection requirements.",
      },
      {
        question: "Can Gately help during emergency evacuations?",
        answer:
          "Yes. The real-time on-site visitor log can be accessed instantly from any device, giving you an accurate headcount of all visitors and employees currently in the building during an emergency.",
      },
      {
        question: "Do you support watchlist screening?",
        answer:
          "Yes, on Premium and Enterprise plans. You can maintain a watchlist of flagged individuals. If a watchlisted visitor attempts to check in, security staff are alerted immediately.",
      },
    ],
  },
  {
    id: "setup-integrations",
    title: "Setup & Integrations",
    description: "Getting started, hardware, and third-party integrations.",
    icon: CogIcon,
    faqs: [
      {
        question: "Is the system easy to set up?",
        answer:
          "Yes. Most teams are up and running in under 10 minutes. The platform requires minimal configuration — just create your account, customise your check-in flow, and you're ready to go.",
      },
      {
        question: "What hardware do I need?",
        answer:
          "Gately works on any modern tablet (iPad or Android) or computer with a web browser. For kiosk setups, we provide recommendations for tablet stands and badge printers, but no proprietary hardware is required.",
      },
      {
        question: "Does Gately integrate with other tools?",
        answer:
          "Yes. Gately integrates with Slack, Microsoft Teams, Google Workspace, and common access-control systems. Enterprise plans also include API access and webhook support for custom integrations.",
      },
      {
        question: "Can I customise the check-in screen with my branding?",
        answer:
          "Absolutely. You can upload your logo, set brand colours, and customise the welcome message. Enterprise plans also support fully custom check-in flows with conditional logic.",
      },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description: "Custom solutions for large organisations.",
    icon: BuildingOffice2Icon,
    faqs: [
      {
        question: "What does the Enterprise plan include?",
        answer:
          "Enterprise includes everything in Premium plus dedicated account management, custom SLA, SSO/SAML support, advanced analytics, priority support, and custom integrations tailored to your organisation's needs.",
      },
      {
        question: "Is there a dedicated support channel for Enterprise?",
        answer:
          "Yes. Enterprise customers get a dedicated support engineer, a private Slack channel, and guaranteed response times defined in your SLA agreement. Phone support is also available.",
      },
    ],
  },
];

const FAQPage = () => {
  const [activeSection, setActiveSection] = useState(faqSections[0].id);
  const [openItems, setOpenItems] = useState<Record<string, number | null>>({
    [faqSections[0].id]: 0,
  });

  const toggleFAQ = (sectionId: string, index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId] === index ? null : index,
    }));
  };

  const currentSection = faqSections.find((s) => s.id === activeSection)!;

  return (
    <>
      <Header />

      <div className="flex min-h-screen flex-col justify-between bg-gray-900">
        <div className="pt-36">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            {/* Heading */}
            <div className="text-center">
              {/* <p className="text-base font-semibold leading-7 text-emerald-400">
                FAQs
              </p> */}
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Frequently Asked Questions
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
                Find answers to common questions about Gately's visitor
                management platform, pricing, security, and more.
              </p>
            </div>

            {/* Section tabs */}
            <div
              role="tablist"
              className="mt-12 flex flex-wrap justify-center gap-3"
            >
              {faqSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                        : "border-white/5 bg-gray-800/50 text-gray-400 hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {section.title}
                  </button>
                );
              })}
            </div>

            {/* Active section header */}
            <div className="mt-12 flex items-center gap-3 border-b border-gray-800 pb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10">
                <currentSection.icon className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {currentSection.title}
                </h2>
                <p className="text-sm text-gray-400">
                  {currentSection.description}
                </p>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="divide-y divide-gray-800">
              {currentSection.faqs.map((faq, index) => {
                const isOpen = openItems[currentSection.id] === index;
                return (
                  <div key={index} className="py-6">
                    <button
                      onClick={() => toggleFAQ(currentSection.id, index)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between text-left"
                    >
                      <span className="pr-4 text-lg font-semibold text-white transition group-hover:text-emerald-400">
                        {faq.question}
                      </span>
                      <ChevronDownIcon
                        className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 text-emerald-400"
                            : "group-hover:text-emerald-400"
                        }`}
                      />
                    </button>
                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="leading-7 text-gray-400">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-16 py-5 pb-10 text-center">
              <p className="text-gray-400">Still have questions?</p>
              <Link
                to="/contact"
                className="mt-4 inline-block rounded-lg bg-emerald-500 px-6 py-3 text-white transition hover:bg-emerald-400"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default FAQPage;
