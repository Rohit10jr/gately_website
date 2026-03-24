import "./Landing.css";
import behanceUrl from "@/assets/svg/behance.svg";
import midiUrl from "@/assets/svg/midi.svg";
import pkgsrcUrl from "@/assets/svg/pkgsrc.svg";
import shazam from "@/assets/svg/shazam.svg";
import tower from "@/assets/svg/tower.svg";
import dunzo from "@/assets/svg/dunzo.svg";
import zenodoUrl from "@/assets/svg/zenodo.svg";

const logos = [
  { src: behanceUrl, name: "Behance" },
  { src: midiUrl, name: "MIDI" },
  { src: pkgsrcUrl, name: "pkgsrc" },
  { src: shazam, name: "shazam" },
  { src: tower, name: "Tower" },
  { src: dunzo, name: "Dunzo" },
  { src: zenodoUrl, name: "Zenodo" },
];

const duplicated = [...logos, ...logos];

export const LogoCarousel = () => {
  return (
    <div className="pt-28 pb-8">
      <p className="text-center text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl">
        Trusted by teams at
      </p>

      <div className="relative overflow-hidden mt-10">
        {/* Left fade edge */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-gray-900 to-transparent" />
        {/* Right fade edge */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-gray-900 to-transparent" />

        <div
          className="flex w-max"
          style={{
            animation: "logo-scroll 30s linear infinite",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.animationPlayState =
              "paused";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.animationPlayState =
              "running";
          }}
        >
          {duplicated.map(({ src, name }, index) => (
            <div
              key={`${name}-${index}`}
              className="mx-10 flex items-center justify-center"
            >
              <img
                src={src}
                alt={name}
                className="h-12 w-auto object-contain brightness-0 invert opacity-35 transition-all duration-300 hover:opacity-70"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
