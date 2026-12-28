import Link from "next/link";
import type { ReactNode } from "react";

/** Shared empty state used wherever the app has no real user data yet. */
export function EmptyState({
  icon,
  title,
  children,
  action,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mt-5 flex flex-col items-center rounded-[24px] border border-dashed border-line bg-card px-6 py-9 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-brand-tint text-brand">
        {icon}
      </span>
      <p className="mt-4 font-display text-[17px] font-extrabold text-ink">
        {title}
      </p>
      <div className="mt-1.5 max-w-[280px] font-sans text-[12.5px] leading-relaxed font-semibold text-ink-soft">
        {children}
      </div>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function EmptyAction({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 font-sans text-[13px] font-bold text-white transition-colors hover:bg-brand-bright"
    >
      {children}
    </Link>
  );
}
