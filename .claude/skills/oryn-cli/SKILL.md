---
name: oryn-cli
description: Manage oryn pipes (scheduled AI automations) and connections (Telegram, Slack, Discord, etc.) via the CLI. Use when the user asks to create, list, enable, disable, run, or debug pipes, or manage service connections from the command line.
---

# Oryn CLI

Use `bun x oryn@latest` to run CLI commands. No separate install needed.

**IMPORTANT**: Always run `bun x` commands from a clean temp directory to avoid node_modules conflicts:
```bash
cd "$(mktemp -d)" && bun x oryn@latest <command>
```

## Shell

- **All platforms** → `bash` (on Windows, the bundled git-portable bash is used automatically)

---

## Pipe Management

Pipes are markdown-based AI automations that run on schedule. Each pipe lives at `~/.oryn/pipes/<name>/pipe.md`.

### Commands

```bash
bun x oryn@latest pipe list                    # List all pipes (compact table)
bun x oryn@latest pipe enable <name>           # Enable a pipe
bun x oryn@latest pipe disable <name>          # Disable a pipe
bun x oryn@latest pipe run <name>              # Run once immediately (for testing)
bun x oryn@latest pipe logs <name>             # View execution logs
bun x oryn@latest pipe install <url-or-path>   # Install from GitHub or local path
bun x oryn@latest pipe delete <name>           # Delete a pipe
bun x oryn@latest pipe models list             # View AI model presets
```

### Creating a Pipe

Create `~/.oryn/pipes/<name>/pipe.md` with YAML frontmatter + prompt:

```markdown
---
schedule: every 30m
enabled: true
preset: ["Primary", "Fallback"]
---

Your prompt instructions here. The AI agent executes this on schedule.

## What to do

1. Query oryn search API for recent activity
2. Process results
3. Output summary / send notification
```

**Schedule syntax**: `every 30m`, `every 1h`, `every day at 9am`, `every monday at 9am`, or cron: `*/30 * * * *`, `0 9 * * *`

**Config fields**: `schedule`, `enabled` (bool), `preset` (string or array — e.g. `"Oai"` or `["Primary", "Fallback"]`), `history` (bool — include previous output as context)

Oryn prepends a context header with time range, timezone, OS, and API URL before each execution. No template variables needed.

After creating:
```bash
bun x oryn@latest pipe install ~/.oryn/pipes/my-pipe
bun x oryn@latest pipe enable my-pipe
bun x oryn@latest pipe run my-pipe   # terminal-only; in-app chat uses the workflow below
```

### Testing from in-app chat

The cloud JWT is intentionally absent from Bash. Do not expose or recover it, and do not use standalone `pipe run`. Test through the authenticated desktop runtime:

```bash
api="${ORYN_LOCAL_API_URL:-http://localhost:3030}"
auth="Authorization: Bearer $ORYN_LOCAL_API_KEY"
curl -sS -X POST -H "$auth" "$api/pipes/my-pipe/run"
curl -sS -H "$auth" "$api/pipes/my-pipe/logs"
```

`{"success":true}` means the run started, not that it passed. Poll for a new terminal log. Bind only after `success: true`; otherwise report its `stderr` and leave the Live View unchanged.

### Editing Config

Edit frontmatter in `~/.oryn/pipes/<name>/pipe.md` directly, or use the API:

```bash
curl -X POST http://localhost:3030/pipes/<name>/config \
  -H "Content-Type: application/json" \
  -d '{"config": {"schedule": "every 1h", "enabled": true}}'
```

### Rules

1. Use `pipe list` (not `--json`) — table output is compact
2. Never dump full pipe JSON — can be 15MB+
3. Check logs first when debugging: `pipe logs <name>`
4. Outside in-app chat, use `pipe run <name>` before waiting for a schedule; in-app chat uses the authenticated runtime above

---

## Connection Management

Manage integrations (Telegram, Slack, Discord, Email, Todoist, Teams) from the CLI.

### Commands

```bash
bun x oryn@latest connection list              # List all connections + status
bun x oryn@latest connection list --json       # JSON output
bun x oryn@latest connection get <id>          # Show saved credentials
bun x oryn@latest connection get <id> --json   # JSON output
bun x oryn@latest connection set <id> key=val  # Save credentials
bun x oryn@latest connection test <id>         # Test a connection
bun x oryn@latest connection remove <id>       # Remove credentials
```

### Examples

```bash
# Set up Telegram
bun x oryn@latest connection set telegram bot_token=123456:ABC-DEF chat_id=5776185278

# Set up Slack webhook
bun x oryn@latest connection set slack webhook_url=https://hooks.slack.com/services/...

# Verify it works
bun x oryn@latest connection test telegram

# Check what's connected
bun x oryn@latest connection list
```

Connection IDs: `telegram`, `slack`, `discord`, `email`, `todoist`, `teams`, `google-calendar`, `openclaw`

Credentials are stored locally at `~/.oryn/connections.json`.

**Per-integration details**: don't guess API shapes from this skill. Run `connection list` or `connection get <id>` — each entry includes a self-describing `description` with credential fields, endpoints, and example bodies. Only fetch the integration you need.

## Publishing pipes to the store

```bash
oryn pipe publish <pipe-name>
```

Reads `~/.oryn/pipes/<pipe-name>/pipe.md`, extracts title/description/icon/category from YAML frontmatter, and publishes to the oryn pipe store. Requires auth (ORYN_API_KEY env var or `~/.oryn/auth.json`).
