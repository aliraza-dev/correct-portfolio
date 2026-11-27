import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <SectionHeading
          id="projects-heading"
          index="04"
          label="Projects"
          title="Selected work"
          intro="A few of the systems I've architected and built."
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.title}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <SpotlightCard tilt={4} className="flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden
                      className="font-mono text-sm text-accent"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {project.period}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-accent-2">
                    {project.tagline}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Chip>{tech}</Chip>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
