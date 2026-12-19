import workflowImage from "@/assets/images/gately_workflow.webp";
import {
  QrCodeIcon,
  ClipboardDocumentListIcon,
  BellAlertIcon,
  UserGroupIcon,
  ArrowRightStartOnRectangleIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

const steps = [
  {
    icon: QrCodeIcon,
    title: "Scan QR Code",
    description: "Visitors scan a QR code at the entrance to begin check-in.",
  },
  {
    icon: ClipboardDocumentListIcon,
    title: "Fill Details & Screening",
    description:
      "Complete a digital form with visitor info and screening questions.",
  },
  {
    icon: BellAlertIcon,
    title: "Host Notified",
    description:
      "The host receives an instant notification about the visitor's arrival.",
  },
  {
    icon: UserGroupIcon,
    title: "Meeting",
    description: "Visitor is welcomed and the meeting begins — no delays.",
  },
  {
    icon: ArrowRightStartOnRectangleIcon,
    title: "Checkout",
    description:
      "Visitor checks out digitally, updating the on-site log in real time.",
  },
  {
    icon: StarIcon,
    title: "Submit Feedback",
    description:
      "Visitors leave a quick rating to help improve the experience.",
  },
];

export default function WorkflowSection() {
  return (
    <div className="sm:pt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A seamless visitor journey, end to end
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            From arrival to departure, every step is automated and effortless —
            for your visitors and your team.
          </p>
        </div>

        {/* Workflow image */}
        <div className="mt-16">
          <img
            src={workflowImage}
            alt="Gately visitor workflow — Scan QR, fill details, notify host, meeting, checkout, feedback"
            className="w-full rounded-2xl"
            loading="lazy"
          />
        </div>

        {/* Step cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative flex flex-col items-center rounded-xl border border-white/5 bg-white/[0.03] p-4 text-center transition-all duration-200 hover:border-emerald-800/40 hover:bg-emerald-950/40"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/30 bg-gray-900 px-2 text-[10px] font-bold text-emerald-400">
                {index + 1}
              </span>
              <step.icon className="mb-3 mt-2 h-7 w-7 text-emerald-400" />
              <h3 className="text-sm font-semibold leading-snug text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
