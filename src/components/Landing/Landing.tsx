import { Link } from "@tanstack/react-router";
import { DecorativeBackground } from "@components/Layouts/DecorativeBackground";

import headline_image from "@/assets/images/gately_overview5.webp";
import kiosk_image from "@/assets/images/kiosk.webp";
import data_security_image from "@/assets/images/gately2.webp";

import { EmailSignupForm } from "@/components/Landing/EmailSignupForm";
import FeatureComparisonTable from "./FeatureComparisonTable";
import WorkflowSection from "./WorkflowSection";
import { LogoCarousel } from "./LogoCarousel";
import { InstallSection } from "@components/Landing/InstallSection";
import TestimonialSection from "./TestimonialSection";
import Header from "@components/Layouts/Header";
import Footer from "./Footer";
import { ShieldCheckIcon, LockClosedIcon } from "@heroicons/react/24/outline";

export const Landing = () => {
  return (
    <>
      <Header />

      <div className="overflow-hidden bg-background">
        <div className="relative isolate pt-12">
          <DecorativeBackground grid="fine" blob="hero" />
          <div className="pt-24 sm:pt-20 lg:pt-24">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
              <div className="mx-auto max-w-2xl py-12 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-6xl">
                  Your front desk just got smarter. Who’s visiting today?
                </h1>
                <p className="mt-6 text-lg leading-8 text-secondary-foreground">
                  A modern, privacy-first visitor management system built for
                  seamless check-ins and secure access. Manage every visitor
                  efficiently—right from your device, no complexity.
                </p>
              </div>

              <div className="pb-6 sm:pb-12">
                <div className="mx-auto flex max-w-7xl justify-center gap-4 px-6 sm:gap-8 lg:px-8">
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground">
                      <ShieldCheckIcon className="h-5 w-5 text-accent" />
                      Secure by Design
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground">
                      <LockClosedIcon className="h-5 w-5 text-accent" />
                      Privacy Focused
                    </div>
                  </div>
                </div>
              </div>

              <img
                src={headline_image}
                alt="Gately dashboard screenshot"
                width={1344}
                height={545}
                className="mt-4 rounded-xl bg-overlay/5 shadow-2xl ring-1 ring-overlay/10"
              />
            </div>
          </div>
        </div>

        <LogoCarousel />

        <div className="relative isolate">
          <DecorativeBackground blob="center" />
          <div className="overflow-hidden pt-32">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
              <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                <div className="lg:pr-8 lg:pt-4">
                  <div className="lg:max-w-lg">
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                      Runs your front desk. Seamlessly.
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-secondary-foreground">
                      Handle every visitor check-in and log without manual work
                      or messy registers.
                    </p>
                  </div>
                </div>
                <img
                  src={data_security_image}
                  alt="Gately visitor log screenshot"
                  className="w-[40rem] max-w-none rounded-xl shadow-xl ring-1 ring-overlay/10 sm:w-[57rem] md:-ml-4 lg:-ml-0"
                />
              </div>
            </div>
          </div>
        </div>

        <WorkflowSection />

        <div className="relative isolate sm:mt-24">
          <DecorativeBackground grid="coarse" blob="center" />
          <div className="pt-16 lg:pt-8">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
              <div className="mx-auto max-w-2xl sm:text-center">
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Invite, Check-in, Notify, Done.
                </h2>
                <p className="mt-6 text-lg leading-8 text-secondary-foreground">
                  From arrival to host notification, every step is handled
                  instantly.
                  <br />
                  Focus on your visitors. We’ll handle the flow.
                </p>
              </div>
            </div>
            <div className="relative pt-16">
              <div className="mx-auto flex max-w-4xl justify-center px-6 lg:px-8">
                <img
                  loading="lazy"
                  src={kiosk_image}
                  alt="Gately check-in kiosk showing a QR code"
                  className="max-h-[60vh] w-auto"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative isolate">
          <DecorativeBackground blob="center" />
          <div className="pt-48">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                <div className="lg:max-w-md">
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    How do we compare?
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-secondary-foreground">
                    Choosing the right visitor management solution matters, so
                    we’ve made the comparison simple.
                    <br />
                    For more details,{" "}
                    <Link to="/faq" className="underline">
                      explore our FAQ page
                    </Link>
                    .
                  </p>
                </div>
                <FeatureComparisonTable />
              </div>
            </div>
          </div>
        </div>

        <TestimonialSection />

        {/* CTA section */}
        <InstallSection />

        <div className="relative isolate sm:pt-8">
          <DecorativeBackground grid="coarse" fadeFrom="bottom-right" />
          <div className="pb-24 pt-24">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
              <div className="mx-auto max-w-2xl sm:text-center">
                <EmailSignupForm
                  title="Stay informed."
                  description="We’ll only share updates that truly matter, nothing more."
                />
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};
