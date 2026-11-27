"use client";

import { Award, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useId, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/experience";
import type { Experience as ExperienceItem } from "@/types";

function ExperienceCard({
  job,
  defaultOpen,
}: {
  job: ExperienceItem;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <motion.li
      className="relative pl-10 sm:pl-14"
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {/* Timeline node */}
      <span
        aria-hidden
        className="absolute left-0 top-7 grid size-4 -translate-x-[7px] place-items-center rounded-full border border-accent bg-bg"
      >
        <span className="size-1.5 rounded-full bg-accent" />
      </span>

      <article className="rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent/30 sm:p-7">
        <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div>
            <h3 className="font-display text-xl font-semibold">{job.role}</h3>
            <p className="mt-1 text-accent">{job.company}</p>
            {job.engagement ? (
              <p className="mt-1 text-sm text-muted">{job.engagement}</p>
            ) : null}
          </div>
          <div className="font-mono text-xs text-muted sm:text-right">
            <p>
              {job.start} – {job.end}
            </p>
            <p className="mt-1">{job.location}</p>
          </div>
        </header>

        {job.highlight ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent-2/40 bg-accent-2/10 px-3 py-1 text-xs font-medium text-accent-2">
            <Award className="size-3.5" aria-hidden />
            {job.highlight}
          </p>
        ) : null}

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={panelId}
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <ul className="mt-5 flex flex-wrap gap-2">
          {job.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full text-sm text-muted transition-colors hover:text-fg"
        >
          {open ? "Hide details" : "Show details"}
          <ChevronDown
            className={`size-4 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden
          />
        </button>
      </article>
    </motion.li>
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <SectionHeading
          id="experience-heading"
          index="03"
          label="Experience"
          title="Where I've worked"
          intro="From freelance web development to leading delivery across eight concurrent enterprise projects."
        />

        <ol ref={listRef} className="relative space-y-6">
          {/* Track and scroll-driven fill */}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 top-0 w-px bg-line"
          />
          <motion.span
            aria-hidden
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-linear-to-b from-accent to-accent-2"
            style={{ scaleY: lineScale }}
          />
          {experiences.map((job, i) => (
            <ExperienceCard
              key={`${job.company}-${job.start}`}
              job={job}
              defaultOpen={i < 2}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
