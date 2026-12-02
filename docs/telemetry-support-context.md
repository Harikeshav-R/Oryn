# Telemetry Support Context

<!-- doc-covers: crates/oryn-telemetry-wire -->
<!-- doc-verified: 86f43d4c8 -->
> **Current.** Last verified against 86f43d4c8 (2026-11-18).

Customers who embed the Oryn CLI can attach a stable, non-PII support
identity to Oryn's existing telemetry pipeline. This lets Oryn support
filter Sentry errors and PostHog events by customer, deployment, or host app.

```bash
export ORYN_SUPPORT_ID="spcust_acme_123"
export ORYN_CUSTOMER_ID="acme"
export ORYN_DEPLOYMENT_ID="prod-laptop-fleet-01"
export ORYN_EMBEDDER="acme-agent"
export ORYN_EMBEDDER_VERSION="2026.6.4"

npx oryn record
```

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `ORYN_SUPPORT_ID` | Stable support ID for this customer/user/deployment. Used as the CLI PostHog `distinct_id` when `ORYN_ANALYTICS_ID` is not set, and attached to Sentry/PostHog as `oryn_support_id`. |
| `ORYN_CUSTOMER_ID` | Customer or organization key, attached as `oryn_customer_id`. |
| `ORYN_DEPLOYMENT_ID` | Fleet, endpoint group, device, or environment key, attached as `oryn_deployment_id`. |
| `ORYN_EMBEDDER` | Name of the app embedding or launching Oryn, attached as `oryn_embedder`. |
| `ORYN_EMBEDDER_VERSION` | Version of the embedding app, attached as `oryn_embedder_version`. |

Aliases are also accepted for easier integration with existing deployments:

| Canonical variable | Accepted aliases |
| --- | --- |
| `ORYN_SUPPORT_ID` | `ORYN_TELEMETRY_ID` |
| `ORYN_CUSTOMER_ID` | `ORYN_ORG_ID`, `ORYN_TELEMETRY_CUSTOMER_ID` |
| `ORYN_DEPLOYMENT_ID` | `ORYN_TELEMETRY_DEPLOYMENT_ID` |
| `ORYN_EMBEDDER` | `ORYN_HOST_APP`, `ORYN_TELEMETRY_HOST_APP` |
| `ORYN_EMBEDDER_VERSION` | `ORYN_HOST_VERSION`, `ORYN_TELEMETRY_HOST_VERSION` |

`ORYN_ANALYTICS_ID` remains the highest-priority explicit PostHog
`distinct_id`. Use it only when you intentionally want to control the exact
person identity. Otherwise prefer `ORYN_SUPPORT_ID`.

## Privacy Boundary

These variables should contain opaque IDs, not emails or names. Oryn
telemetry still follows the normal telemetry settings: `--disable-telemetry`
turns it off, and telemetry does not include screen content, audio, transcripts,
or file contents.

The JavaScript/Swift SDK does not send first-party Oryn telemetry on its
own. If an SDK host wants Oryn support correlation, it should set the same
environment variables when launching the Oryn CLI/engine, and may also add
the same fields to the host application's own Sentry/PostHog reports.
