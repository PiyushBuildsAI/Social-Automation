"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactElement } from "react";

import { AutoMateLogo } from "@/components/automate-logo";
import {
  BellIcon,
  BoltIcon,
  CalendarIcon,
  ChartIcon,
  ChatIcon,
  HomeIcon,
  MegaphoneIcon,
  PlusIcon,
  UserIcon,
  UsersIcon,
} from "@/components/app/line-icons";

const links: { href: string; label: string; Icon: (props: { className?: string }) => ReactElement }[] = [
  { href: "/home", label: "Home", Icon: HomeIcon },
  { href: "/inbox", label: "Inbox", Icon: ChatIcon },
  { href: "/automations", label: "Automations", Icon: BoltIcon },
  { href: "/leads", label: "Leads", Icon: UsersIcon },
  { href: "/analytics", label: "Analytics", Icon: ChartIcon },
  { href: "/broadcast", label: "Broadcast", Icon: MegaphoneIcon },
  { href: "/schedule", label: "Schedule", Icon: CalendarIcon },
  { href: "/notifications", label: "Notifications", Icon: BellIcon },
  { href: "/profile", label: "Profile", Icon: UserIcon },
];

/** Wide-viewport sidebar. Hidden below `lg`; the bottom nav handles small screens. */
export function DesktopNav() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-[260px] shrink-0 flex-col border-r border-line bg-card px-5 py-6 lg:flex">
      <Link href="/home" className="flex items-center gap-2.5 px-1">
        <AutoMateLogo className="h-10 w-10" />
        <span className="font-display text-[22px] leading-none font-extrabold tracking-tight text-ink">
          AutoMate
        </span>
      </Link>

      <Link
        href="/automations/new"
        className="mt-6 flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-bright font-display text-[15px] font-bold text-white shadow-[0_12px_22px_-10px_rgba(124,58,237,0.85)] transition-transform active:scale-[0.99]"
      >
        <PlusIcon className="h-4 w-4" />
        New automation
      </Link>

      <nav aria-label="Main" className="mt-6 flex-1 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {links.map(({ href, label, Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 font-sans text-[14px] font-bold transition-colors ${
                    active
                      ? "bg-brand-tint text-brand"
                      : "text-ink-soft hover:bg-surface hover:text-ink"
                  }`}
                >
                  <Icon className="h-[20px] w-[20px]" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="px-1 font-sans text-[11.5px] font-semibold text-ink-faint">
        Less work. More you.
      </p>
    </aside>
  );
}
