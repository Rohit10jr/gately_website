import { useState, useEffect, useCallback } from "react";
import { StarIcon } from "@heroicons/react/24/solid";

const testimonials = [
  {
    quote:
      "Gately transformed our front desk from a bottleneck into a seamless experience. Check-in times dropped from 5 minutes to under 30 seconds — and our visitors actually compliment the process now.",
    author: "Sarah Mitchell",
    role: "Head of Workplace Operations",
    company: "Meridian Technologies",
    stars: 5,
  },
  {
    quote:
      "We manage three office locations and Gately keeps everything in sync. Pre-registration alone saved our reception team over 10 hours a week — and the real-time dashboard is a game-changer during audits.",
    author: "James Okoro",
    role: "Facilities Director",
    company: "Brightpath Group",
    stars: 5,
  },
  {
    quote:
      "Security and compliance were our top priorities. Gately gave us instant watchlist alerts, digital NDA signing, and a full visitor audit trail — all without slowing down the check-in experience.",
    author: "Priya Sharma",
    role: "Chief Security Officer",
    company: "Vantage Health",
    stars: 5,
  },
];

const AUTO_PLAY_MS = 3000;

export default function TestimonialSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number) => {
    setActive(index);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [paused, active]);

  const t = testimonials[active];

  return (
    <div
      className="relative isolate mt-32 sm:mt-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        // Moving focus between the dots stays inside the section
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 flex justify-center">
        <div className="w-[40rem] h-[20rem] rounded-full bg-emerald-500/[0.07] blur-7xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8 relative">
        {/* Top accent line */}
        <div className="mx-auto w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent mb-12" />

        <figure className="flex flex-col items-center text-center min-h-[280px] sm:min-h-[240px]">
          {/* Stars */}
          <div className="flex gap-1 mb-8">
            {Array.from({ length: t.stars }).map((_, i) => (
              <StarIcon key={i} className="w-5 h-5 text-emerald-400" />
            ))}
          </div>

          {/* Quote — fade transition via key */}
          <blockquote
            key={active}
            className="relative animate-fade-in"
          >
            <span
              aria-hidden="true"
              className="absolute -top-8 -left-4 text-6xl font-serif text-emerald-500/20 leading-none select-none"
            >
              &ldquo;
            </span>
            <p className="text-xl sm:text-2xl font-medium leading-relaxed text-white tracking-tight">
              {t.quote}
            </p>
          </blockquote>

          {/* Divider */}
          <div className="mt-10 w-12 h-px bg-white/10" />

          {/* Author */}
          <figcaption
            key={`author-${active}`}
            className="mt-8 flex flex-col items-center gap-1 animate-fade-in"
          >
            <div className="text-base font-semibold text-white">
              {t.author}
            </div>
            <div className="text-sm text-gray-400">
              {t.role},{" "}
              <span className="text-emerald-400/80">{t.company}</span>
            </div>
          </figcaption>
        </figure>

        {/* Indicator dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-emerald-400"
                  : "w-4 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="mx-auto w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent mt-12" />
      </div>
    </div>
  );
}
