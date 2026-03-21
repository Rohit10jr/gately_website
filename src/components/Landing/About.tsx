import anthony from "../../assets/images/anthony.jpg";
import rami from "../../assets/images/rami.jpeg";
import {
  LockClosedIcon,
  SparklesIcon,
  UserGroupIcon,
  ArrowPathIcon
} from "@heroicons/react/20/solid";
import {
  BoltIcon,
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  RocketLaunchIcon
} from "@heroicons/react/24/outline";
import Footer from "./Footer";
import Header from "../Layouts/Header";

const stats = [
  { label: "Faster check-ins", value: "2x" },
  { label: "Setup time", value: "< 10 mins" },
  { label: "Manual work reduced", value: "80%" },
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
  // {
  //   name: "Always learning.",
  //   description:
  //     "Iure sed ab. Aperiam optio placeat dolor facere. Officiis pariatur eveniet atque et dolor.",
  //   icon: AcademicCapIcon,
  // },
  // {
  //   name: "Share everything you know.",
  //   description:
  //     "Laudantium tempora sint ut consectetur ratione. Ut illum ut rem numquam fuga delectus.",
  //   icon: SparklesIcon,
  // },
  // {
  //   name: "Enjoy downtime.",
  //   description:
  //     "Culpa dolorem voluptatem velit autem rerum qui et corrupti. Quibusdam quo placeat.",
  //   icon: SunIcon,
  // },
];
// const team = [
//   {
//     name: "Rami Awar",
//     // role: "Founder",
//     imageUrl: rami,
//   },
//   {
//     name: "Anthony Malkoun",
//     // role: "Founder",
//     imageUrl: anthony,
//   },
// ];

export default function About() {
  return (
    <div className="bg-gray-900">
      {/* Header */}
      <Header />

      <main className="relative isolate">
        {/* Background */}
        <div
          className="absolute inset-x-0 top-4 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
          aria-hidden="true"
        >
          <div
            className="aspect-[1108/632] w-[69.25rem] flex-none bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-25"
            style={{
              clipPath:
                "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
            }}
          />
        </div>

        {/* Header section */}
        <div className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl pt-24 text-center sm:pt-40">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              We simplify how visitors are managed.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Gone are the days of paper registers and manual check-ins. Manage every visitor efficiently with a modern, streamlined system designed for speed, security, and a seamless front desk experience.
            </p>
          </div>
        </div>

        {/* Content section */}
        <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-10 text-base leading-7 text-gray-300 lg:max-w-none lg:grid-cols-2">

              {/* LEFT COLUMN */}
              <div className="space-y-10">
                <div className="group flex gap-4 border-l border-gray-700 pl-4 transition-all duration-300 hover:border-emerald-400 hover:translate-x-1">
                  <BoltIcon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0 transition group-hover:text-emerald-400" />
                  <p className="transition group-hover:text-white">
                    We believe in focusing on what truly matters. When it comes to visitor
                    management, it’s about creating a smooth, secure, and efficient experience—
                    not dealing with manual processes or unnecessary complexity.
                  </p>
                </div>

                <div className="group flex gap-4 border-l border-gray-700 pl-4 transition-all duration-300 hover:border-emerald-400 hover:translate-x-1">
                  <ClipboardDocumentCheckIcon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0 transition group-hover:text-emerald-400" />
                  <p className="transition group-hover:text-white">
                    Our goal is to simplify how visitors are handled from entry to exit. Whether
                    it’s quick check-ins, real-time tracking, or instant notifications, everything
                    is designed to save time and improve the overall experience—without friction
                    or delays.
                  </p>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-10">
                <div className="group flex gap-4 border-l border-gray-700 pl-4 transition-all duration-300 hover:border-emerald-400 hover:translate-x-1">
                  <ShieldCheckIcon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0 transition group-hover:text-emerald-400" />
                  <p className="transition group-hover:text-white">
                    Security and reliability are at the core of what we build. We believe visitor
                    data should be handled responsibly, with systems that give you full visibility
                    and control while maintaining a professional and seamless front desk experience.
                  </p>
                </div>

                <div className="group flex gap-4 border-l border-gray-700 pl-4 transition-all duration-300 hover:border-emerald-400 hover:translate-x-1">
                  <RocketLaunchIcon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0 transition group-hover:text-emerald-400" />
                  <p className="transition group-hover:text-white">
                    We’re continuously improving and evolving the product, guided by real-world
                    usage and feedback. While we’ve built a solid foundation, our focus remains on
                    making visitor management faster, simpler, and more effective for every
                    organization.
                  </p>
                </div>
              </div>

            </div>
            <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mt-28 lg:grid-cols-4">
              {stats.map((stat, statIdx) => (
                <div
                  key={statIdx}
                  className="flex flex-col-reverse gap-y-3 border-l border-white/20 pl-6"
                >
                  <dt className="text-base leading-7 text-gray-300">
                    {stat.label}
                  </dt>
                  <dd className="text-3xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Image section */}
        {/* <div className="mt-32 sm:mt-40 xl:mx-auto xl:max-w-7xl xl:px-8">
          <img
            src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2894&q=80"
            alt=""
            className="aspect-[9/4] w-full object-cover xl:rounded-3xl"
          />
        </div> */}

        {/* Values section */}
        <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our values
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              More than a roadmap, our values define how we build and where we’re headed—guiding every decision we make along the way.
            </p>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base leading-7 text-gray-300 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:gap-x-16">
            {values.map((value) => (
              <div key={value.name} className="relative pl-9">
                <dt className="inline font-semibold text-white">
                  <value.icon
                    className="absolute left-1 top-1 h-5 w-5 text-indigo-500"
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
        <div className="mx-auto mt-32  mb-40 max-w-7xl px-6 sm:mt-40 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our team
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              We’re a focused team building modern solutions to simplify visitor management.
              Our approach combines thoughtful design, practical workflows, and a commitment
              to delivering a seamless experience for every organization.
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              While we may be small, we move fast and are continuously improving the product based
              on real-world needs to ensure it remains simple, reliable, and effective.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
