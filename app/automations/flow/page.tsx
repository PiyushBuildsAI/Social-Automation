import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenHeader, ScreenShell } from "@/components/app/shell";
import { BoltIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function AutomationFlowScreen() {
  await requireSession();
  return (
    <ScreenShell className="pt-2" nav>
      <ScreenHeader title="Automation Flow" back="/automations/new" />

      <div className="flex-1 overflow-y-auto px-5 pb-4 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pb-8">
        <EmptyState
          icon={<BoltIcon className="h-6 w-6" />}
          title="No flow to show yet"
          action={<EmptyAction href="/automations/new">Build a flow</EmptyAction>}
        >
          Add a trigger and an action, then your flow will appear here step by step.
        </EmptyState>
      </div>
    </ScreenShell>
  );
}
