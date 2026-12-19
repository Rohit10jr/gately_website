import {
  LockClosedIcon,
  SparklesIcon,
  UserGroupIcon,
  ArrowPathIcon,
} from "@heroicons/react/20/solid";
import {
  BoltIcon,
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { DecorativeBackground } from "../Layouts/DecorativeBackground";

const stats = [
  { label: "Faster check-ins", value: "2x" },
  { label: "Setup time", value: "< 10 mins" },
  { label: "Manual work reduced", value: "80%" },
];
const principles = [
  {
    icon: BoltIcon,
    text: "We believe in focusing on what truly matters. When it comes to visitor management, it’s about creating a smooth, secure, and efficient experience— not dealing with manual processes or unnecessary complexity.",
  },
  {
    icon: ClipboardDocumentCheckIcon,
    text: "Our goal is to simplify how visitors are handled from entry to exit. Whether it’s quick check-ins, real-time tracking, or instant notifications, everything is designed to save time and improve the overall experience—without friction or delays.",
  },
  {
    icon: ShieldCheckIcon,
    text: "Security and reliability are at the core of what we build. We believe visitor data should be handled responsibly, with systems that give you full visibility and control while maintaining a professional and seamless front desk experience.",
  },
  {
    icon: RocketLaunchIcon,
    text: "We’re continuously improving and evolving the product, guided by real-world usage and feedback. While we’ve built a solid foundation, our focus remains on making visitor management faster, simpler, and more effective for every organization.",
  },
];
const values = [
  {
    name: "Security comes first.",
    description:
      "Every visitor interaction is designed with security in mind—giving you full visibility and control without slowing down the experience.",
    icon: LockClosedIcon,
  },
  {
    name: "Built for simplicity.",
    description:
      "Visitor management shouldn’t be complicated. We focus on creating a system that is intuitive, fast, and easy for anyone to use.",
    icon: SparklesIcon,
  },
  {
    name: "Designed for real workflows.",
    description:
      "From check-in to exit, every step is built around how visitors actually move through your space—making operations smoother and more efficient.",
    icon: UserGroupIcon,
  },
  {
    name: "Always improving.",
    description:
      "We continuously refine and evolve the product based on real usage, ensuring it adapts to your needs as they grow.",
    icon: ArrowPathIcon,
  },
];

export default function About() {
  return (
    <main className="relative isolate">
      <DecorativeBackground blob="top" />

      {/* Header section */}
      <div className="px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl pt-24 text-center sm:pt-40">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            We simplify how visitors are managed.
          </h1>
          <p className="mt-6 text-lg leading-8 text-secondary-foreground">
            Gone are the days of paper registers and manual check-ins. Manage
            every visitor efficiently with a modern, streamlined system designed
            for speed, security, and a seamless front desk experience.
          </p>
        </div>
      </div>

      {/* Content section */}
      <div className="mx-auto mt-20 max-w-7xl px-6 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-10 text-base leading-7 text-secondary-foreground lg:max-w-none lg:grid-cols-2">
            {/* Two columns of two principles each */}
            {[principles.slice(0, 2), principles.slice(2)].map(
              (column, columnIdx) => (
                <div key={columnIdx} className="space-y-10">
                  {column.map((principle) => (
                    <div
                      key={principle.text}
                      className="group flex gap-4 border-l border-border pl-4 transition-all duration-300 hover:translate-x-1 hover:border-accent"
                    >
                      <principle.icon className="mt-1 h-6 w-6 flex-shrink-0 text-muted-foreground transition group-hover:text-accent" />
                      <p className="transition group-hover:text-foreground">
                        {principle.text}
                      </p>
                    </div>
                  ))}
                </div>
              ),
            )}
          </div>
          <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mt-28 lg:grid-cols-3">
            {stats.map((stat, statIdx) => (
              <div
                key={statIdx}
                className="flex flex-col-reverse gap-y-3 border-l border-overlay/20 pl-6"
              >
                <dt className="text-base leading-7 text-secondary-foreground">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Values section */}
      <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our values
          </h2>
          <p className="mt-6 text-lg leading-8 text-secondary-foreground">
            More than a roadmap, our values define how we build and where we’re
            headed—guiding every decision we make along the way.
          </p>
        </div>
        <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base leading-7 text-secondary-foreground sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:gap-x-16">
          {values.map((value) => (
            <div key={value.name} className="relative pl-9">
              <dt className="inline font-semibold text-foreground">
                <value.icon
                  className="absolute left-1 top-1 h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                {value.name}
              </dt>{" "}
              <dd className="inline">{value.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Team section */}
      <div className="mx-auto mb-40 mt-32 max-w-7xl px-6 sm:mt-40 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our team
          </h2>
          <p className="mt-6 text-lg leading-8 text-secondary-foreground">
            We’re a focused team building modern solutions to simplify visitor
            management. Our approach combines thoughtful design, practical
            workflows, and a commitment to delivering a seamless experience for
            every organization.
          </p>
          <p className="mt-6 text-lg leading-8 text-secondary-foreground">
            While we may be small, we move fast and are continuously improving
            the product based on real-world needs to ensure it remains simple,
            reliable, and effective.
          </p>
        </div>
      </div>
    </main>
  );
}
