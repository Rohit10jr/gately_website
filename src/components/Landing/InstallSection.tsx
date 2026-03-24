import { Link } from "@tanstack/react-router";
import logo_w_border from "@/assets/images/logo_w_border.png";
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
    <div id="install" className="isolate mt-32 sm:mt-32">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-12 bg-white/5 px-6 py-16 ring-1 ring-white/10 sm:rounded-3xl sm:p-8 lg:mx-20 lg:max-w-none lg:flex-row lg:items-center lg:py-20 xl:gap-x-20 xl:px-20">
          <img
            className="hidden lg:block h-32 w-full flex-none rounded-2xl object-contain lg:aspect-square lg:h-auto lg:max-w-[15vw] 2xl:max-w-[10vw]"
            src={logo_w_border}
            alt="Gately logo"
          />
          <div className="mt-4 lg:mt-0 flex w-full flex-col items-center lg:flex-auto lg:items-start">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center md:text-left">
              <span className="text-emerald-400">Ready to modernise</span> your
              front desk?
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-300 text-center md:text-left">
              Start managing visitors digitally in minutes — no complex setup, no
              hardware required.
            </p>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap gap-4">
              {highlights.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-gray-300"
                >
                  <item.icon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  {item.text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-6 py-3 text-sm font-semibold text-white text-center transition-colors duration-200 shadow-lg shadow-emerald-600/20"
              >
                Start Free Trial
              </Link>
              {/* <Link
                to="/contact"
                className="rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white text-center transition-all duration-200"
              >
                Book a Demo
              </Link> */}
            </div>

            <p className="mt-4 text-xs text-gray-500">
              No credit card required. 14-day free trial on all plans.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
