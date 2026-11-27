import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-0"
            >
              <div className="absolute left-1/2 top-0 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]" />
              <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
            </div>

            <div className="relative">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <span className="text-muted">06 /</span> Contact
              </p>
              <h2
                id="contact-heading"
                className="mx-auto max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                Let&apos;s build something{" "}
                <span className="text-gradient">reliable</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted">
                Have a project, a role or an architecture problem to talk
                through? Email is the fastest way to reach me.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Magnetic>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-on-accent shadow-[0_0_32px_-8px_var(--accent)]"
                  >
                    <Mail className="size-4" aria-hidden />
                    {profile.email}
                  </a>
                </Magnetic>
                <CopyButton value={profile.email} label="Copy email" />
              </div>

              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
