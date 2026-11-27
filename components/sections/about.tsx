import { Activity, Cloud, Layers, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { focusAreas, profile } from "@/data/profile";
import type { Focus } from "@/types";

const icons: Record<Focus["icon"], typeof Layers> = {
  layers: Layers,
  cloud: Cloud,
  activity: Activity,
  users: Users,
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <SectionHeading
          id="about-heading"
          index="01"
          label="About"
          title="Engineer, architect and team lead"
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map((area, i) => {
              const Icon = icons[area.icon];
              return (
                <li key={area.title}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <SpotlightCard className="h-full p-6">
                      <span className="mb-4 grid size-10 place-items-center rounded-lg border border-line bg-surface-2 text-accent">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <h3 className="font-display text-lg font-semibold">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {area.text}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
