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
        <div className="h-[20rem] w-[40rem] rounded-full bg-emerald-500/[0.07] blur-7xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        {/* Top accent line */}
        <div className="mx-auto mb-12 h-px w-16 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

        <figure className="flex min-h-[280px] flex-col items-center text-center sm:min-h-[240px]">
          {/* Stars */}
          <div className="mb-8 flex gap-1">
            {Array.from({ length: t.stars }).map((_, i) => (
              <StarIcon key={i} className="h-5 w-5 text-accent" />
            ))}
          </div>

          {/* Quote — fade transition via key */}
          <blockquote key={active} className="relative animate-fade-in">
            <span
              aria-hidden="true"
              className="absolute -left-4 -top-8 select-none font-serif text-6xl leading-none text-emerald-500/20"
            >
              &ldquo;
            </span>
            <p className="text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl">
              {t.quote}
            </p>
          </blockquote>

          {/* Divider */}
          <div className="mt-10 h-px w-12 bg-overlay/10" />

          {/* Author */}
          <figcaption
            key={`author-${active}`}
            className="mt-8 flex animate-fade-in flex-col items-center gap-1"
          >
            <div className="text-base font-semibold text-foreground">
              {t.author}
            </div>
            <div className="text-sm text-muted-foreground">
              {t.role},{" "}
              <span className="text-accent dark:text-accent/80">
                {t.company}
              </span>
            </div>
          </figcaption>
        </figure>

        {/* Indicator dots */}
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-accent"
                  : "w-4 bg-overlay/20 hover:bg-overlay/40"
              }`}
            />
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="mx-auto mt-12 h-px w-16 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
      </div>
    </div>
  );
}
