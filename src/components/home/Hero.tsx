import { Check } from "lucide-react";
import { hero } from "@/content/site";
import { Button, Container } from "../ui";
import { Aperture } from "./Aperture";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots-dark mask-radial opacity-70" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-ember-500/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-orange-700/10 blur-[120px]" />
      <Container className="relative grid items-center gap-10 pb-16 pt-12 sm:gap-14 sm:pb-20 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[13px] font-medium text-white/85 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-500" />
            </span>
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.5rem]">
            {hero.title}
            <br />
            <span className="text-ember-500">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65 text-pretty">{hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href} className="w-full sm:w-auto">{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="ghostDark" className="w-full sm:w-auto">{hero.secondaryCta.label}</Button>
          </div>
          <ul className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {hero.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-white/80">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ember-500/15">
                  <Check className="h-3 w-3 text-ember-400" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
        <Aperture />
      </Container>
    </section>
  );
}
