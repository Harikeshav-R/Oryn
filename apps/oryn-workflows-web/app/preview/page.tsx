// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

"use client";

import { WorkflowsApp } from "@oryn/workflows-ui";
import { createFixtureWorkflowsPlatform, fixtureWorkflowAnalysis } from "@oryn/workflows-ui/fixture";

const previewPlatform = createFixtureWorkflowsPlatform();

export default function WorkflowsPreviewPage() {
  return <WorkflowsApp platform={previewPlatform} initialAnalysis={fixtureWorkflowAnalysis} storageKey={null} />;
}
