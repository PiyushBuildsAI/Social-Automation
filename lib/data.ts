/**
 * Shared content types and colour mappings.
 *
 * This file intentionally contains no records. Screens render real data from
 * the authenticated user or a deliberate empty state.
 */

export type Tint = "violet" | "pink" | "mint" | "amber" | "sky" | "danger";

export type Automation = {
  id: string;
  title: string;
  description: string;
  category: "Lead Generation" | "Sales" | "Support";
  tint: Tint;
};

export type Conversation = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread?: boolean;
  lead?: boolean;
  tint: Tint;
};

export type ChatMessage = {
  id: string;
  from: "them" | "me";
  text: string;
  time: string;
  link?: { title: string; url: string; caption: string; tint: Tint };
};

export type Lead = {
  id: string;
  name: string;
  email: string;
  note: string;
  time: string;
  status: "New" | "Qualified" | "Replied";
  tint: Tint;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "activity" | "system";
  tint: Tint;
};

export type FlowStep = {
  id: string;
  kind: "Trigger" | "Action" | "Condition";
  title: string;
  detail: string;
  tint: Tint;
};

export type Post = {
  id: string;
  title: string;
  tint: Tint;
  tag: string;
};

export type Stat = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  tint: Tint;
};

export type ActivityItem = {
  id: string;
  title: string;
  body: string;
  time: string;
  tint: Tint;
};

/** Tailwind classes per tint — keeps colour mapping in one place. */
export const tintClasses: Record<Tint, { soft: string; ink: string; dot: string }> = {
  violet: { soft: "bg-brand-soft", ink: "text-brand", dot: "bg-brand" },
  pink: { soft: "bg-pink-soft", ink: "text-pink", dot: "bg-pink" },
  mint: { soft: "bg-mint-soft", ink: "text-mint", dot: "bg-mint" },
  amber: { soft: "bg-amber-soft", ink: "text-amber-ink", dot: "bg-amber-ink" },
  sky: { soft: "bg-sky-soft", ink: "text-sky", dot: "bg-sky" },
  danger: { soft: "bg-danger-soft", ink: "text-danger", dot: "bg-danger" },
};
