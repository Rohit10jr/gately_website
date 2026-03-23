import Header from "../Layouts/Header";
import Footer from "./Footer";

export default function Privacy() {
  return (
    <>
      <Header />

      <div className="bg-gray-900 border-r border-white/5 h-full flex flex-col justify-between">
        <div className="relative isolate pt-12">
          <div className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-white text-md lg:text-xl font-light">
              <h1 className="text-3xl font-bold">Privacy Policy</h1>
              <br />
              <h1>Effective Date: March 23, 2026</h1>
              <br />
              Welcome to Gately ("gately," "we," "us," and/or "our"). This
              Privacy Policy explains how we collect, use, and protect
              information in connection with our visitor management platform and
              related services ("Services"). gately is designed with
              privacy-first principles — visitor data is processed locally or on
              your self-hosted infrastructure, and we do not access or store it
              on our servers.
              <br />
              <br />
              <strong className="font-bold">Data Controller:</strong> Your
              organisation acts as the data controller for visitor personal data
              collected through the Services. gately acts as a data processor
              only to the extent described in this policy.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Information We Collect</h2>
              <br />
              <strong className="font-bold">Voluntarily Provided:</strong> We
              collect information you provide directly, such as your name, email
              address, and organisation details when you register an account,
              request support, or subscribe to updates.
              <br />
              <br />
              <strong className="font-bold">Visitor Check-In Data:</strong> When
              your organisation uses gately to manage visitor check-ins, the
              information collected from visitors (such as name, contact details,
              host name, and visit purpose) is stored on your own
              infrastructure. gately does not have access to this visitor data
              in self-hosted deployments.
              <br />
              <br />
              <strong className="font-bold">Usage and Analytics:</strong> We use
              Umami, a privacy-preserving analytics tool, to collect anonymous
              usage information about interactions with our marketing website.
              No personally identifiable information is collected through this
              tool.
              <br />
              <br />
              <strong className="font-bold">Error Reporting:</strong> If
              enabled, we may collect error and diagnostic information through
              crash reporting tools to help us improve the Services. This data
              is only collected with your explicit consent and does not include
              visitor personal data.
              <br />
              <br />

              <h2 className="text-2xl font-bold">How We Use Your Information</h2>
              <br />
              We use the information we collect to:
              <br />
              <br />
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide, operate, and improve the Services.</li>
                <li>
                  Respond to your support requests and enquiries.
                </li>
                <li>
                  Send you product updates and relevant communications (only
                  where you have subscribed or consented).
                </li>
                <li>
                  Analyse anonymous usage patterns to improve the user
                  experience.
                </li>
                <li>
                  Comply with legal obligations where applicable.
                </li>
              </ul>
              <br />

              <h2 className="text-2xl font-bold">
                Data Sharing and Disclosure
              </h2>
              <br />
              <strong className="font-bold">Service Providers:</strong> We may
              share limited information with trusted third-party service
              providers (such as email delivery or error reporting services)
              only to the extent necessary to deliver the Services. We require
              these providers to handle data securely and in accordance with
              applicable privacy laws.
              <br />
              <br />
              <strong className="font-bold">No Sale of Data:</strong> We do not
              sell, rent, or trade your personal information or visitor data to
              any third party.
              <br />
              <br />
              <strong className="font-bold">Legal Requirements:</strong> We may
              disclose information if required to do so by law or in response to
              valid legal process, or where necessary to protect the rights,
              property, or safety of gately, our users, or the public.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Visitor Data Responsibility</h2>
              <br />
              Your organisation is responsible for ensuring that visitor data
              collected through gately is handled in compliance with applicable
              data protection laws (including GDPR where relevant). This includes
              informing visitors about data collection, obtaining necessary
              consents, and managing data retention periods. gately provides
              configuration tools to help you meet these obligations.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Data Security</h2>
              <br />
              We employ industry-standard security measures to protect
              information in our control. For self-hosted deployments, the
              security of visitor data depends on the security practices of your
              own infrastructure. We encourage you to follow security best
              practices and keep your installation up to date.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Data Retention</h2>
              <br />
              We retain your account information for as long as your account is
              active or as needed to provide the Services. You may request
              deletion of your account and associated data at any time by
              contacting us. For visitor data stored on your infrastructure,
              retention is managed by your organisation.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Your Rights</h2>
              <br />
              Depending on your location, you may have rights regarding your
              personal data, including the right to access, correct, delete, or
              restrict its processing. To exercise any of these rights, please
              contact us at{" "}
              <a
                href="mailto:support@gately.app"
                className="underline hover:text-gray-300"
              >
                support@gately.app
              </a>
              . We will respond within the timeframe required by applicable law.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Changes to This Policy</h2>
              <br />
              We may update this Privacy Policy from time to time. We will
              notify subscribers of material changes via email. We encourage
              you to review this page periodically to stay informed about how we
              protect your information.
              <br />
              <br />

              <h2 className="text-2xl font-bold">Contact Us</h2>
              <br />
              If you have questions about this Privacy Policy or our data
              practices, please contact us at{" "}
              <a
                href="mailto:support@gately.app"
                className="underline hover:text-gray-300"
              >
                support@gately.app
              </a>
              .
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
