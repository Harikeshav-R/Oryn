// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

"use client";

import { WorkflowsApp } from "@oryn/workflows-ui";
import { createWebWorkflowsPlatform } from "@oryn/workflows-ui/web";

const platform = createWebWorkflowsPlatform({
  runtimeEndpoint: "/api/workflows/runtime",
  analysisEndpoint: "/api/workflows/analyze",
  cachedAnalysisEndpoint: "/api/workflows/analysis",
  analysisJobsEndpoint: "/api/workflows/analysis-jobs",
  accountUrl: "/login?next=/workflows",
});

export function WebsiteWorkflows() {
  return <WorkflowsApp platform={platform} storageKey="oryn-workflows:web:last-analysis" />;
}
