"use client";

import { ArrowRight, MapPin } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import portrait from "@/assets/images/me.jpg";
import { LinkedinIcon } from "@/components/ui/brand-icons";
import { CountUp } from "@/components/ui/count-up";
import { Magnetic } from "@/components/ui/magnetic";
import { profile, stats } from "@/data/profile";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

function RotatingRole() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % profile.roles.length),
      2800,
    );
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={profile.roles[index]}
          className="text-gradient whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  // Feed the pointer position to the spotlight layer through CSS variables.
  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <section
      id="top"
      aria-label="Introduction"
      onPointerMove={onPointerMove}
      className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28"
    >
      {/* Background: drifting gradient mesh, dot grid, pointer spotlight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 size-[34rem] animate-drift rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -bottom-52 -right-32 size-[38rem] animate-drift-slow rounded-full bg-accent-2/15 blur-[130px]" />
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,30%),color-mix(in_srgb,var(--accent)_11%,transparent),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
      </div>

      <motion.div
        className="container-page grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div>
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-xs text-muted"
          >
            <MapPin className="size-3.5 text-accent" aria-hidden />
            {profile.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-display text-xl text-muted sm:text-2xl"
          >
            <span className="sr-only">{profile.roles.join(", ")}</span>
            <span aria-hidden>
              <RotatingRole />
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.title}. {profile.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-on-accent shadow-[0_0_32px_-8px_var(--accent)] transition-shadow hover:shadow-[0_0_44px_-6px_var(--accent)]"
              >
                Get in touch
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
            </Magnetic>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent/50"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="relative mx-auto w-56 sm:w-72 lg:w-full lg:max-w-sm"
        >
          <div
            aria-hidden
            className="absolute -inset-1 animate-spin-slow rounded-full bg-conic from-accent via-transparent to-accent-2 opacity-70 blur-[2px]"
          />
          <div className="relative aspect-square overflow-hidden rounded-full border-4 border-bg">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 384px, 288px"
              className="size-full object-cover"
            />
          </div>
        </motion.div>

        <motion.dl
          variants={item}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:col-span-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group bg-surface/80 px-5 py-6 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--accent)_14%,var(--surface))]"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold transition-colors duration-300 group-hover:text-accent sm:text-4xl">
                  {typeof stat.value === "number" ? (
                    <CountUp value={stat.value} />
                  ) : (
                    stat.value
                  )}
                  {stat.suffix ? (
                    <span className="text-accent">{stat.suffix}</span>
                  ) : null}
                </span>
                <span
                  aria-hidden
                  className="mt-1 block font-mono text-xs text-muted transition-colors duration-300 group-hover:text-fg"
                >
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
