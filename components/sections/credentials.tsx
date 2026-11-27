import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { credentials } from "@/data/credentials";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-16 py-12 sm:py-14"
    >
      <div className="container-page">
        <SectionHeading
          id="credentials-heading"
          index="05"
          label="Credentials"
          title="Certifications & education"
        />

        <ul className="grid gap-4 md:grid-cols-3">
          {credentials.map((credential, i) => {
            const Icon =
              credential.kind === "education" ? GraduationCap : Award;
            return (
              <li key={credential.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="flex h-full gap-4 rounded-card border border-line bg-surface p-6">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-accent">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold leading-snug">
                        {credential.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {credential.issuer}
                      </p>
                      {credential.note ? (
                        <p className="mt-3 font-mono text-xs text-accent-2">
                          {credential.note}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
