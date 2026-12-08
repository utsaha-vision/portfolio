import { BrainCircuit, Cloud, Eye, Sparkles } from "lucide-react";

const chips = [
  { icon: Eye, label: "Computer Vision", className: "left-0 top-[18%]" },
  { icon: Sparkles, label: "LLM Agents", className: "right-0 top-[18%]" },
  { icon: BrainCircuit, label: "Predictive ML", className: "left-0 bottom-[28%]" },
  { icon: Cloud, label: "Cloud Native", className: "right-0 bottom-[28%]" },
];

export function Aperture() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] [perspective:1000px] lg:max-w-[520px]" aria-hidden>
      <div className="hero-orbit-scene absolute inset-[4%]">
        <div className="hero-orbit hero-orbit--tilted" />
        <div className="hero-orbit hero-orbit--crossed" />
        <div className="hero-orbit hero-orbit--dotted">
          <span className="hero-orbit-node hero-orbit-node--top" />
          <span className="hero-orbit-node hero-orbit-node--bottom" />
        </div>
        <div className="hero-core">
          <div className="hero-core-shine" />
          <div className="hero-core-grid" />
          <span className="hero-core-point" />
        </div>
        <div className="hero-scene-label hero-scene-label--top">INTELLIGENCE ENGINE</div>
        <div className="hero-scene-label hero-scene-label--bottom">BUILT FOR WHAT&apos;S NEXT</div>
      </div>

      {chips.map(({ icon: I, label, className }) => (
        <div
          key={label}
          className={`absolute z-10 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-ink-2/90 py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.7)] backdrop-blur ${className}`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ember-500/15 text-ember-400">
            <I className="h-3.5 w-3.5" strokeWidth={1.8} />
          </span>
          {label}
        </div>
      ))}
    </div>
  );
}
