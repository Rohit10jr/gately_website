// Create component that shows how privacy works + privacy policy

import { useState } from "react";
import Header from "@components/Layouts/Header";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first open by default

  const faqs = [
    {
      question: "How are visitor check-ins handled?",
      answer:
        "Visitors can check in quickly using a digital interface, such as a kiosk or QR-based system. The process is designed to be fast, intuitive, and seamless for both visitors and front desk staff.",
    },
    {
      question: "Can I track visitors in real time?",
      answer:
        "Yes. You get real-time visibility into who is currently on-site, along with a complete history of past visits, ensuring better control and awareness at all times.",
    },
    {
      question: "How is visitor data kept secure?",
      answer:
        "Visitor data is handled with strong security practices, giving you full control over access and visibility. Our system is designed to ensure data is stored and managed responsibly at every step.",
    },
    {
      question: "Is the system easy to set up?",
      answer:
        "Absolutely. The platform is built for quick setup with minimal configuration, allowing you to start managing visitors efficiently without complex onboarding or technical overhead.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Header />

      <div className="pt-40 lg:-mt-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* Heading */}
          <p className="mt-8 text-base font-semibold leading-7 text-indigo-500">
            FAQs
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h1>

          {/* FAQ Accordion */}
          <div className="mt-10 divide-y divide-gray-800 border-t border-gray-800">
            {faqs.map((faq, index) => (
              <div key={index} className="py-6">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="group flex w-full items-center justify-between text-left"
                >
                  <span className="text-lg font-semibold text-white group-hover:text-emerald-400 transition">
                    {faq.question}
                  </span>

                  <ChevronDownIcon
                    className={`h-5 w-5 text-gray-400 transition-all duration-300 ${
                      openIndex === index
                        ? "rotate-180 text-white"
                        : "group-hover:text-emerald-400"
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? "grid-rows-[1fr] opacity-100 mt-4"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-400 leading-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Optional CTA */}
          <div className="mt-16 text-center py-5 pb-10">
            <p className="text-gray-400">
              Still have questions?
            </p>
            <button className="mt-4 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg transition">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;