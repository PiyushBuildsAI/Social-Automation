import { BottomNav } from "@/components/app/bottom-nav";
import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenShell } from "@/components/app/shell";
import { Sparkle } from "@/components/app/ui";
import { BoltIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function AutomationsScreen() {
  await requireSession();
  return (
    <ScreenShell surface nav>
      <div className="flex-1 overflow-y-auto px-5 pt-6 lg:mx-auto lg:w-full lg:max-w-5xl lg:px-10 lg:pt-10 lg:pb-10">
        <div className="flex items-start justify-between">
          <h1 className="font-display text-[26px] font-extrabold text-ink">
            Automations
          </h1>
          <Sparkle className="mt-1 h-6 w-6 rotate-12" />
        </div>

        <EmptyState
          icon={<BoltIcon className="h-6 w-6" />}
          title="No automations yet"
          action={<EmptyAction href="/automations/new">Create automation</EmptyAction>}
        >
          Build a flow that replies, captures leads or sends a guide when someone
          engages with your account.
        </EmptyState>
      </div>

      <BottomNav />
    </ScreenShell>
  );
}
