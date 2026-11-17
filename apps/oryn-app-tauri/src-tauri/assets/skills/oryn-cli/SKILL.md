---
name: oryn-cli
description: Manage oryn pipes (scheduled AI automations) and connections (Telegram, Slack, Discord, etc.) via the CLI. Use when the user asks to create, list, enable, disable, run, or debug pipes, or manage service connections from the command line.
---

# Oryn CLI

Use `bun x oryn@latest` to run CLI commands. No separate install needed — bun is bundled with the app and injected into PATH.

## Shell

- **macOS/Linux** → `bash`
- **Windows** → `powershell`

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
preset: Oai
---

Your prompt instructions here. The AI agent executes this on schedule.

## What to do

1. Query oryn search API for recent activity
2. Process results
3. Output summary / send notification
```

**Schedule syntax**: `every 30m`, `every 1h`, `every day at 9am`, `every monday at 9am`, or cron: `*/30 * * * *`, `0 9 * * *`

**Config fields**: `schedule`, `enabled` (bool), `preset` (AI preset name), `history` (bool — include previous output as context)

Oryn prepends a context header with time range, timezone, OS, and API URL before each execution. No template variables needed.

After creating:
```bash
bun x oryn@latest pipe install ~/.oryn/pipes/my-pipe
bun x oryn@latest pipe enable my-pipe
bun x oryn@latest pipe run my-pipe   # test immediately
```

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
4. Use `pipe run <name>` to test before waiting for schedule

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

Connection IDs: `telegram`, `slack`, `discord`, `email`, `todoist`, `teams`, `google-calendar`, `apple-intelligence`, `openclaw`

Credentials are stored locally at `~/.oryn/connections.json`.
