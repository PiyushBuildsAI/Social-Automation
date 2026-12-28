import { BottomNav } from "@/components/app/bottom-nav";
import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenShell } from "@/components/app/shell";
import { Sparkle } from "@/components/app/ui";
import { UsersIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function LeadsScreen() {
  await requireSession();
  return (
    <ScreenShell surface nav>
      <div className="flex-1 overflow-y-auto px-5 pt-6 lg:mx-auto lg:w-full lg:max-w-5xl lg:px-10 lg:pt-10 lg:pb-10">
        <header className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 font-display text-[26px] font-extrabold text-ink">
            Leads
            <Sparkle className="h-5 w-5" />
          </h1>
        </header>

        <EmptyState
          icon={<UsersIcon className="h-6 w-6" />}
          title="No leads yet"
          action={<EmptyAction href="/automations/new">Create an automation</EmptyAction>}
        >
          When someone comments or replies to an automation, their details will be
          captured here.
        </EmptyState>
      </div>

      <BottomNav />
    </ScreenShell>
  );
}
