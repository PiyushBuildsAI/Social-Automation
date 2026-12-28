import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenHeader, ScreenShell } from "@/components/app/shell";
import { GaugeIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function AnalyticsScreen() {
  await requireSession();
  return (
    <ScreenShell surface className="pt-2" nav>
      <ScreenHeader title="Analytics" back="/home" />

      <div className="flex-1 overflow-y-auto px-5 pb-6 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pb-10">
        <EmptyState
          icon={<GaugeIcon className="h-6 w-6" />}
          title="No analytics yet"
          action={<EmptyAction href="/connect">Connect an account</EmptyAction>}
        >
          Conversations, leads and response times will be measured as soon as your
          first account is connected.
        </EmptyState>
      </div>
    </ScreenShell>
  );
}
