import behanceUrl from "@/assets/svg/behance.svg";
import midiUrl from "@/assets/svg/midi.svg";
import pkgsrcUrl from "@/assets/svg/pkgsrc.svg";
import shazamUrl from "@/assets/svg/shazam.svg";
import towerUrl from "@/assets/svg/tower.svg";
import dunzoUrl from "@/assets/svg/dunzo.svg";
import zenodoUrl from "@/assets/svg/zenodo.svg";

const logos = [
  { src: behanceUrl, name: "Behance" },
  { src: midiUrl, name: "MIDI" },
  { src: pkgsrcUrl, name: "pkgsrc" },
  { src: shazamUrl, name: "Shazam" },
  { src: towerUrl, name: "Tower" },
  { src: dunzoUrl, name: "Dunzo" },
  { src: zenodoUrl, name: "Zenodo" },
];

const duplicated = [...logos, ...logos];

export const LogoCarousel = () => {
  return (
    <div className="pb-8 pt-28">
      <p className="text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
        Trusted by teams at
      </p>

      {/* Gutter wrapper: padding on the overflow-hidden strip itself wouldn't clip the logos */}
      <div className="mx-auto mt-10 max-w-7xl px-6 sm:px-8 lg:px-16">
        <div className="relative overflow-hidden">
          {/* Left fade edge */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
          {/* Right fade edge */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

          <div className="flex w-max animate-logo-scroll hover:[animation-play-state:paused] motion-reduce:animate-none">
            {duplicated.map(({ src, name }, index) => (
              <div
                key={`${name}-${index}`}
                className="mx-10 flex items-center justify-center"
              >
                <img
                  src={src}
                  alt={name}
                  className="h-12 w-auto object-contain opacity-35 brightness-0 transition-all duration-300 hover:opacity-70 dark:invert"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
