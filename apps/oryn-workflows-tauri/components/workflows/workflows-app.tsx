// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

"use client";

import { WorkflowsApp as SharedWorkflowsApp } from "@oryn/workflows-ui";
import { desktopWorkflowsPlatform } from "@/lib/workflows/desktop-platform";

export function WorkflowsApp() {
  return <SharedWorkflowsApp platform={desktopWorkflowsPlatform} />;
}
