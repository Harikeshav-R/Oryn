# @oryn/agent

**One-liner to connect Oryn to your AI agent.**

Set up full Oryn integration with any AI agent (OpenClaw, OpenClaw, etc.) in one command. Includes data sync, skills, and optional morning summaries.

## Quick Start

```bash
# Full setup with morning summaries at 8am
bunx @oryn/agent --setup openclaw --morning 08:00

# That's it! You'll get daily briefings via Telegram/WhatsApp/etc.
```

## What It Does

1. **Syncs your screen data** - Daemon runs locally, syncs to your agent every hour
2. **Installs skills** - recall, search, digest, context
3. **Schedules morning summary** - Agent sends you daily briefing at specified time
4. **Just works** - Survives reboots, runs in background

## Usage

```bash
# Setup with morning summary
bunx @oryn/agent --setup user@server --morning 08:00

# Setup without morning summary
bunx @oryn/agent --setup user@server

# Custom sync interval (30 min)
bunx @oryn/agent --setup user@server --sync-interval 1800

# Check status
bunx @oryn/agent --status user@server

# Remove integration
bunx @oryn/agent --remove user@server
```

## Options

| Flag | Description |
|------|-------------|
| `--setup <host>` | Set up full integration |
| `--remove <host>` | Remove integration |
| `--status <host>` | Check integration status |
| `--morning <HH:MM>` | Schedule morning summary |
| `--sync-interval <s>` | Sync frequency (default: 3600) |
| `--skip-sync` | Don't set up data sync |
| `--skip-skills` | Don't install skills |

## Requirements

- [Oryn](https://oryn.app) running locally
- SSH access to your agent server
- AI agent that supports skills (OpenClaw, OpenClaw, etc.)

## What You Get

After setup, ask your agent:

- "What was I working on yesterday?"
- "Find when I saw that error message"
- "Summarize my screen activity today"
- "What meetings did I have this week?"

With `--morning`, you'll receive a daily briefing at the specified time:

```
Good morning! Here's your briefing:

**Yesterday's Focus:**
- VS Code: ~3 hours
- Chrome: ~2 hours
- Slack: ~45 min

**Action Items Found:**
- [ ] Fix auth bug
- [ ] Review PR #234

**Pattern:** Deep focus morning, meetings afternoon.
```

## How It Works

```
Your Computer                    Your Agent Server
┌─────────────┐                  ┌─────────────────┐
│  Oryn │ ──sync daemon──▶ │ ~/.oryn/  │
│  (records)  │    (hourly)      │   db.sqlite     │
└─────────────┘                  └────────┬────────┘
                                          │
                                          ▼
                                 ┌─────────────────┐
                                 │  AI Agent       │
                                 │  (OpenClaw)     │
                                 │                 │
                                 │  Skills query   │
                                 │  the database   │
                                 └────────┬────────┘
                                          │
                                          ▼
                                 ┌─────────────────┐
                                 │  Telegram/      │
                                 │  WhatsApp/etc   │
                                 └─────────────────┘
```

## License

MIT - Part of [Oryn](https://github.com/Harikeshav-R/Oryn)
