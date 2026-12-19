import { Link } from "@tanstack/react-router";
import { Logo } from "@components/Layouts/Logo";
import {
  ClockIcon,
  ShieldCheckIcon,
  BoltIcon,
} from "@heroicons/react/24/outline";

const highlights = [
  {
    icon: ClockIcon,
    text: "Setup in under 10 minutes",
  },
  {
    icon: ShieldCheckIcon,
    text: "GDPR-ready & privacy-first",
  },
  {
    icon: BoltIcon,
    text: "2x faster visitor check-ins",
  },
];

export const InstallSection = () => {
  return (
    <div id="install" className="isolate mt-32">
      <div className="mx-auto max-w-7xl sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-12 bg-overlay/5 px-6 py-16 ring-1 ring-overlay/10 sm:rounded-3xl sm:p-8 lg:mx-20 lg:max-w-none lg:flex-row lg:items-center lg:py-20 xl:gap-x-20 xl:px-20">
          <div className="hidden flex-none lg:flex">
            <Logo size="lg" showName={false} />
          </div>
          <div className="mt-4 flex w-full flex-col items-center lg:mt-0 lg:flex-auto lg:items-start">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-left">
              <span className="text-accent">Ready to modernise</span> your front
              desk?
            </h2>
            <p className="mt-4 text-center text-lg leading-8 text-secondary-foreground lg:text-left">
              Start managing visitors digitally in minutes — no complex setup,
              no hardware required.
            </p>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap gap-4">
              {highlights.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-secondary-foreground"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0 text-accent" />
                  {item.text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Link
                to="/signup"
                className="rounded-lg bg-emerald-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-colors duration-200 hover:bg-emerald-500"
              >
                Start Free Trial
              </Link>
            </div>

            <p className="mt-4 text-xs text-subtle-foreground">
              No credit card required. 14-day free Premium trial for every new
              account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
