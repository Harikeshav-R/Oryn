# Oryn

**Operational knowledge, verified action, governed improvement.**

Oryn observes authorized workplace activity, discovers how work gets done, transforms verified procedures into safe and testable AI-powered automations, detects when those automations fail, learns from approved human corrections, and maintains an evolving organizational understanding of operational work.

---

## Core Experiences

Oryn combines five integrated experiences over a shared operational knowledge model, evidence history, permissions system, workflow lifecycle, and change-approval workflow:

1. **Collective Procedural Intelligence:** Discover and share verified ways of working across applications, including decisions, exceptions, source evidence, and measurable business outcomes.
2. **Automatic Agent Engineering:** Turn sufficiently understood procedures into reviewable task agents with explicit capability and authorization boundaries without requiring manual reconstruction of every step.
3. **Agent Flight Simulator:** Evaluate agent candidates in isolated environments against realistic normal, edge, and failure cases before production use and after every change.
4. **Operational Immune System:** Detect abnormal business outcomes via independent readback verification, pause unsafe actions, explain incidents, and propose bounded repairs.
5. **Continuous Improvement:** Version workflows and agents like code, learn from authorized expert corrections, run regression suites, and roll out approved changes safely.

## Why Oryn

- Critical operational procedures are scattered across employees' heads, recordings, static documents, spreadsheets, chats, and business software.
- A conventional automation can complete every UI click and still produce an incorrect business outcome.
- Small changes to a vendor interface, supplier document format, or business rule can break brittle scripts.
- Oryn's core unit is a **verified operational capability**: a repeatable business objective backed by evidence, allowed decisions, required outcomes, executable behavior, evaluation coverage, maintenance history, and explicit human ownership.

## Architecture & Privacy Boundaries

Oryn separates private local capture from governed organizational knowledge and execution:

- **Local-first deterministic capture:** Permitted desktop observation, application/window exclusions, protected-field masking, validation, exact matching, and encrypted private evidence storage stay local on the employee's device.
- **Governed cloud inference:** Authorized semantic inference uses approved cloud models through an Oryn-managed LiteLLM gateway with zero content retention and US processing rules. Model output is never authorization to publish policy, approve a payment, or broaden an agent's scope.
- **Human-owned lifecycle:** Witnessing an action never makes it organizational policy. Workflow publication, agent promotion, consequential action approvals, and repair rollouts remain gated by authorized human owners and independent outcome verification.

## Authoritative Specifications

- [`PRODUCT.md`](PRODUCT.md) — Product requirements, personas, autonomy ladder, risk tiers, privacy rules, and v1.0 acceptance criteria.
- [`TECHNICAL.md`](TECHNICAL.md) — System context, trust boundaries, cross-component contracts, state machines, and non-negotiable invariants.
- [`GLOSSARY.md`](GLOSSARY.md) — Canonical domain vocabulary and definitions.

## Repository Structure

| Directory | Contents |
| --- | --- |
| `apps/` | Desktop application (`apps/oryn-app-tauri/`) and Workflows web host (`apps/oryn-workflows-web/`) |
| `crates/` | Rust capture, accessibility, audio, storage, redaction, sync, engine, and gateway crates (`oryn-*`) |
| `packages/` | CLI, TypeScript/Node SDK, MCP server (`oryn-mcp`), browser extension, AI gateway, shared workflows UI, and E2E suite |
| `demo/` | Interactive frontend prototype (`demo/oryn-prototype/`) and launch/hackathon video assets (`demo/video/`) |
| `docs/` | Developer onboarding, design guidelines, testing checklists, and subsystem specifications |
| `evals/` | Coding-agent regression evaluations |
| `infra/` | Build runners and deployment infrastructure |
| `scripts/` | Repository development and maintenance scripts |
| `third-party/` | Vendored and patched upstream Rust dependencies |

## Development

### Rust workspace

```bash
cargo check --workspace
```

### Interactive prototype (`demo/oryn-prototype`)

```bash
cd demo/oryn-prototype
bun install
bun run dev         # http://localhost:5173
bun run typecheck   # TypeScript check
bun run lint        # ESLint
bun run build       # Production static build in dist/
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) for contributor guidelines and repository conventions.

## Demo & Links

- **Narrated demo video:** https://www.youtube.com/watch?v=OgdZj3pdXt4
- **Presentation slides:** [`demo/video/submission/oryn-contest-slides.pdf`](demo/video/submission/oryn-contest-slides.pdf)
- **Source repository:** https://github.com/Harikeshav-R/Oryn
- **Maintainer:** Harikeshav Rameshkumar (`r.harikeshav@gmail.com`)

## License

See [LICENSE.md](LICENSE.md).
