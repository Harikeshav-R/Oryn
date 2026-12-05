// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

"use client";

import { WorkflowsApp } from "@oryn/workflows-ui";
import {
  createFixtureEnterpriseWorkflowsPlatform,
  fixtureWorkflowAnalysis,
} from "@oryn/workflows-ui/fixture";

const enterprisePlatform = createFixtureEnterpriseWorkflowsPlatform();

export default function EnterpriseWorkflowsPreviewPage() {
  return (
    <WorkflowsApp
      platform={enterprisePlatform}
      initialAnalysis={{
        ...fixtureWorkflowAnalysis,
        scope: { id: "organization", kind: "organization", label: "Organization" },
        processing: { location: "confidential-cloud", label: "Confidential cloud" },
      }}
      initialScopeId="organization"
      storageKey={null}
    />
  );
}
