import type { ReactNode } from "react";

/** The 3 proof pillars carried through every page (01 §2). */
export interface Pillar {
  index: number;
  title: string;
  short: string;
  body: string;
  icon: ReactNode;
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const pillars: Pillar[] = [
  {
    index: 1,
    title: "Local & accountable",
    short: "Owner-led, BC-licensed, named people you can call.",
    body: "We're based here, licensed here, and answerable to you directly, not a regional branch of a national chain. When something needs attention, you reach a person who knows your site, not a ticket queue.",
    icon: (
      <svg viewBox="0 0 40 40" {...stroke}>
        <path d="M20 4C13 4 8 9 8 16c0 8 12 20 12 20s12-12 12-20c0-7-5-12-12-12Z" />
        <circle cx="20" cy="16" r="4" />
      </svg>
    ),
  },
  {
    index: 2,
    title: "Fast response",
    short: "Real, stated response targets for the service area.",
    body: "Speed is the whole point of choosing local. We commit to response targets we can actually meet across the Interior, patrol on schedules that fit your risk, and document every visit so you know we showed up.",
    icon: (
      <svg viewBox="0 0 40 40" {...stroke}>
        <circle cx="20" cy="21" r="13" />
        <path d="M20 21l6-5M20 8V5M14 5h12" />
      </svg>
    ),
  },
  {
    index: 3,
    title: "Trained & modern",
    short: "Vetted officers plus sensible, integrated technology.",
    body: "Our officers are vetted and trained to BC standards, and we back them with monitoring, reporting, and integrated systems, the useful parts of modern security, without the corporate bloat or overselling.",
    icon: (
      <svg viewBox="0 0 40 40" {...stroke}>
        <path d="M20 5l13 5v8c0 8-6 14-13 17C13 32 7 26 7 18v-8l13-5Z" />
        <path d="M15 19l4 4 7-8" />
      </svg>
    ),
  },
];
