import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenHeader, ScreenShell } from "@/components/app/shell";
import { SendIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function BroadcastScreen() {
  await requireSession();
  return (
    <ScreenShell className="pt-2" nav>
      <ScreenHeader title="Broadcast Message" back="/home" />

      <div className="flex-1 overflow-y-auto px-5 pb-4 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pb-8">
        <EmptyState
          icon={<SendIcon className="h-6 w-6" />}
          title="No audience yet"
          action={<EmptyAction href="/connect">Connect an account</EmptyAction>}
        >
          Connect Instagram or Facebook to broadcast a message to your followers or
          captured leads.
        </EmptyState>
      </div>
    </ScreenShell>
  );
}
