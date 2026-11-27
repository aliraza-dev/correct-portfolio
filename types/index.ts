export type NavItem = {
  id: string;
  label: string;
};

export type Stat = {
  /** Numeric stats count up; text stats render as-is. */
  value: number | string;
  suffix?: string;
  label: string;
};

export type Focus = {
  icon: "layers" | "cloud" | "sparkles" | "users";
  title: string;
  text: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Experience = {
  company: string;
  role: string;
  /** Client-facing role, when it differs from the employer title. */
  engagement?: string;
  location: string;
  start: string;
  end: string;
  highlight?: string;
  bullets: string[];
  stack: string[];
};

export type Project = {
  title: string;
  /** Dates or the employer the project was built at. */
  context: string;
  tagline: string;
  description: string;
  stack: string[];
  link?: { label: string; href: string };
};

export type Credential = {
  kind: "certification" | "education";
  title: string;
  issuer: string;
  note?: string;
};
