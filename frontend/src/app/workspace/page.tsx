import { AppShell } from "@/components/app-shell";
import { ResearchWorkspace } from "@/components/research-workspace";

export default function WorkspacePage() {
  return (
    <AppShell
      active="workspace"
      title="AI research workspace"
      description="Conversation, context and citations"
    >
      <ResearchWorkspace />
    </AppShell>
  );
}
