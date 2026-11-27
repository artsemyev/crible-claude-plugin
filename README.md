# Crible for Claude Code

> **DRAFT: not published.** Prepared locally on 2026-11-27. Do not make this repository public or submit it to a directory until the open decisions in `PUBLISHING.md` are settled.

Crible is an After Effects assistant that builds and edits **real, editable** projects: checkpoints before every change, rendered frame checks, and Restore. This plugin lets you use Crible from Claude Code instead of the Crible panel chat.

## What you need

- After Effects with the **Crible panel installed** and running (Crible supports After Effects 2022 and later; Windows and macOS). Get it at https://aapower.co.
- A Crible account. New accounts get a 7-day free trial; afterwards Crible is a one-time licence (AI provider subscriptions are separate and not included).
- Claude Code.

## Install

In Claude Code:

```
/plugin marketplace add <owner>/<this-repository>
/plugin install crible@aapower
```

In the Claude desktop app: Customize, Plugins, Add, Add marketplace, then paste this repository's address.

## Use

Open After Effects (keep the Crible panel open), then in Claude Code run `/crible:crible-ae` and describe what you want, for example: "Create an animated statistics card in the open project."

## How it works

- The plugin starts a small local MCP proxy that talks to the Crible panel on `127.0.0.1`. It does not send your project anywhere by itself; the model you chose sees what the tools return.
- Licence and trial are checked by the Crible panel against AA Power servers, not by this plugin. The `crible_read_web` tool reads public web pages you ask it to.
- The skill (`skills/crible-ae`) carries the working rules the panel gives its own agent: project state, checkpoints, verification, motion review and render rules.

## Support

https://aapower.co
