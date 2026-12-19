import { useId } from "react";

// Decorative grid and blurred glow drawn behind a section. Only absolute -z-10 layers:
// the parent needs `relative isolate` so they stay inside it.
//
// grid:     lines plus a few filled squares; "fine" = 100px cells, brighter lines
//           (page heroes), "coarse" = 200px cells, fainter lines (home sections)
// fadeFrom: corner where the grid is strongest; it fades out towards the opposite side
// blob:     "hero" = animated, offset to the left of the hero text
//           "center" = animated, centred, 16rem below the section top
//           "top" = static, centred at the very top (About)

const gridSettings = {
  fine: {
    size: 100,
    y: -1,
    stroke: "stroke-gray-900/[0.07] dark:stroke-white/10",
  },
  coarse: { size: 200, y: 0, stroke: "stroke-gray-900/5 dark:stroke-white/5" },
};

const fadeMasks = {
  "top-right":
    "[mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]",
  "bottom-right":
    "[mask-image:radial-gradient(100%_100%_at_bottom_right,white,transparent)]",
};

const blobSettings = {
  hero: {
    container:
      "absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]",
    shape: "complex-animation opacity-10 dark:opacity-20",
  },
  center: {
    container:
      "absolute inset-x-0 top-10 -z-10 flex transform-gpu justify-center pt-64 blur-3xl",
    shape: "complex-animation flex-none opacity-10 dark:opacity-20",
  },
  top: {
    container:
      "absolute inset-x-0 top-4 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl",
    shape: "flex-none opacity-15 dark:opacity-25",
  },
};

const blobClipPath =
  "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)";

export const DecorativeBackground = ({
  grid,
  fadeFrom = "top-right",
  blob,
}: {
  grid?: keyof typeof gridSettings;
  fadeFrom?: keyof typeof fadeMasks;
  blob?: keyof typeof blobSettings;
}) => {
  // SVG pattern ids are global to the page, so each instance needs its own
  const patternId = `grid-${useId().replace(/:/g, "")}`;
  const g = grid && gridSettings[grid];
  const b = blob && blobSettings[blob];

  return (
    <div aria-hidden="true">
      {g && (
        <svg
          className={`absolute inset-0 -z-10 h-full w-full ${g.stroke} ${fadeMasks[fadeFrom]}`}
        >
          <defs>
            <pattern
              id={patternId}
              width={g.size}
              height={g.size}
              x="50%"
              y={g.y}
              patternUnits="userSpaceOnUse"
            >
              <path d="M.5 200V.5H200" fill="none" />
            </pattern>
          </defs>
          <svg
            x="50%"
            y={g.y}
            className="overflow-visible fill-gray-200/30 dark:fill-gray-800/20"
          >
            <path
              d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect
            width="100%"
            height="100%"
            strokeWidth={0}
            fill={`url(#${patternId})`}
          />
        </svg>
      )}
      {b && (
        <div className={b.container}>
          <div
            className={`aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] ${b.shape}`}
            style={{ clipPath: blobClipPath }}
          />
        </div>
      )}
    </div>
  );
};
