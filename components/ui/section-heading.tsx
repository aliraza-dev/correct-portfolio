import { Reveal } from "./reveal";

type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
};

export function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="text-muted">{index} /</span> {label}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-muted">{intro}</p> : null}
    </Reveal>
  );
}
