import Link from "next/link";
import type { ReactNode } from "react";

import { DesktopNav } from "@/components/app/desktop-nav";
import { ChevronLeft } from "@/components/app/line-icons";

/**
 * Every screen renders inside this shell.
 *
 * Below `lg` it is a phone-sized column centred on a larger viewport (no device
 * chrome and no status bar — this is an app screen). At `lg` and up the web
 * version takes over: app screens get a sidebar and a full-width content area,
 * marketing/auth screens become a centred wide card.
 */
export function ScreenShell({
  children,
  className = "",
  surface = false,
  nav = false,
  size = "auth",
}: {
  children: ReactNode;
  className?: string;
  surface?: boolean;
  /** Show the desktop sidebar on wide viewports. */
  nav?: boolean;
  /** Width of the centred card for non-nav screens on wide viewports. */
  size?: "auth" | "wide";
}) {
  const wideCard =
    size === "wide"
      ? "lg:my-auto lg:h-auto lg:max-w-3xl lg:rounded-[36px]"
      : "lg:my-auto lg:h-auto lg:max-w-[560px] lg:rounded-[36px]";

  return (
    <div
      className={`flex min-h-dvh w-full justify-center bg-page sm:p-6 lg:items-center ${
        nav ? "lg:justify-start lg:items-stretch lg:p-0" : ""
      }`}
    >
      {nav ? <DesktopNav /> : null}
      <section
        className={`pwa-safe-insets relative flex w-full max-w-[430px] flex-col overflow-hidden sm:h-[852px] sm:rounded-[42px] sm:shadow-[0_34px_70px_-34px_rgba(43,35,64,0.5)] ${
          surface ? "bg-surface" : "bg-card"
        } ${
          nav
            ? "lg:h-dvh lg:max-w-none lg:flex-1 lg:rounded-none lg:shadow-none"
            : wideCard
        } ${className}`}
      >
        {children}
      </section>
    </div>
  );
}

/** Back chevron + title, with an optional trailing action. */
export function ScreenHeader({
  title,
  back,
  right,
  subtitle,
}: {
  title: string;
  back?: string;
  right?: ReactNode;
  subtitle?: string;
}) {
  return (
    <header className="flex shrink-0 items-center gap-3 px-5 pt-5 pb-3 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pt-8">
      {back ? (
        <Link
          href={back}
          aria-label="Go back"
          className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-line"
        >
          <ChevronLeft className="h-[22px] w-[22px]" />
        </Link>
      ) : null}
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-[23px] leading-tight font-extrabold text-ink">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-0.5 font-sans text-[12.5px] font-semibold text-ink-soft">
            {subtitle}
          </p>
        ) : null}
      </div>
      {right}
    </header>
  );
}

/** Small uppercase-ish section label used between blocks. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-[15px] font-bold text-ink">{children}</h2>
  );
}

/** White card with the app's standard border + radius. */
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[22px] border border-line bg-card ${className}`}
    >
      {children}
    </div>
  );
}
