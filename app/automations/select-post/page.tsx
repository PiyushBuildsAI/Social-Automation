import { EmptyAction, EmptyState } from "@/components/app/empty-state";
import { ScreenHeader, ScreenShell } from "@/components/app/shell";
import { SparklesIcon } from "@/components/app/line-icons";
import { requireSession } from "@/lib/session";

export default async function SelectPostScreen() {
  await requireSession();
  return (
    <ScreenShell surface nav>
      <ScreenHeader
        title="Select Post"
        back="/automations"
        subtitle="Choose which post will trigger this automation."
      />

      <div className="flex-1 overflow-y-auto px-5 lg:mx-auto lg:w-full lg:max-w-4xl lg:px-10 lg:pb-8">
        <EmptyState
          icon={<SparklesIcon className="h-6 w-6" />}
          title="No posts available"
          action={<EmptyAction href="/connect">Connect Instagram</EmptyAction>}
        >
          Connect a professional Instagram account and your recent posts will show up
          here.
        </EmptyState>
      </div>
    </ScreenShell>
  );
}
