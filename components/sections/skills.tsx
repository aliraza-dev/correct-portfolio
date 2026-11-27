"use client";

import { motion, type Variants } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/skills";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3 } },
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <SectionHeading
          id="skills-heading"
          index="02"
          label="Skills"
          title="The stack I work with"
          intro="From API design to cluster operations: the tools I use to build, ship and observe production systems."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              className={`rounded-card border border-line bg-surface p-6 ${
                i === 1 ? "md:row-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {group.title}
              </h3>
              <motion.ul
                className="flex flex-wrap gap-2"
                variants={list}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={chip}
                    whileHover={{ y: -3 }}
                    className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
