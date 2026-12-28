import { BottomNav } from "@/components/app/bottom-nav";
import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenShell } from "@/components/app/shell";
import { ChatIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function InboxScreen() {
  await requireSession();
  return (
    <ScreenShell surface nav>
      <div className="flex-1 overflow-y-auto px-5 pt-6 lg:mx-auto lg:w-full lg:max-w-5xl lg:px-10 lg:pt-10 lg:pb-10">
        <header className="flex items-center justify-between">
          <h1 className="font-display text-[26px] font-extrabold text-ink">Inbox</h1>
        </header>

        <EmptyState
          icon={<ChatIcon className="h-6 w-6" />}
          title="No conversations yet"
          action={<EmptyAction href="/connect">Connect an account</EmptyAction>}
        >
          DMs and comments will appear here after you connect Instagram or Facebook.
        </EmptyState>
      </div>

      <BottomNav />
    </ScreenShell>
  );
}
