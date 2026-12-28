import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenHeader, ScreenShell } from "@/components/app/shell";
import { BellIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function NotificationsScreen() {
  await requireSession();
  return (
    <ScreenShell surface className="pt-2" nav>
      <ScreenHeader title="Notifications" back="/home" />

      <div className="flex-1 overflow-y-auto px-5 pb-6 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pb-10">
        <EmptyState
          icon={<BellIcon className="h-6 w-6" />}
          title="You're all caught up"
          action={<EmptyAction href="/home">Back to Home</EmptyAction>}
        >
          Activity and system alerts will show up here.
        </EmptyState>
      </div>
    </ScreenShell>
  );
}
