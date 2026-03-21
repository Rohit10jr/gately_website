// Create component that shows how privacy works + privacy policy

import Header from "@components/Layouts/Header";

const FAQPage = () => {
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
    }
  ];

  return (
    <>
      <Header></Header>

      <div className="pt-40 h-full lg:-mt-20">
        <div className="mx-auto max-w-7xl px-6 h-full lg:px-8 lg:flex lg:items-center">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <p className="text-base font-semibold leading-7 text-indigo-600">
              FAQs
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-8 text-base leading-7 text-gray-300 lg:max-w-none lg:grid-cols-2">
              <div>
                <h1 className="text-xl font-semibold mb-2">
                  {faqs[0].question}
                </h1>
                <p>{faqs[0].answer}</p>
                <h1 className="text-xl font-semibold mt-8 mb-2">
                  {faqs[1].question}
                </h1>
                <p>{faqs[1].answer}</p>
              </div>
              <div>
                <h1 className="text-xl font-semibold mb-2">
                  {faqs[2].question}
                </h1>
                <p>{faqs[2].answer}</p>
              </div>
            </div>
            <div className="mt-10 flex"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;
