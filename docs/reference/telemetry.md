---
layout: docs
title: Docs - Reference
description: "How to turn off AppMap usage telemetry in VS Code, JetBrains, the AppMap CLI, the MCP server, and when AppMap is driven by an AI coding agent."
toc: true
reference: true
name: Telemetry
step: 20.5
---

# Telemetry

- [Telemetry](#telemetry)
  - [What is collected](#what-is-collected)
  - [Turning telemetry off](#turning-telemetry-off)
    - [Visual Studio Code](#visual-studio-code)
    - [JetBrains IDEs](#jetbrains-ides)
    - [AI coding agents and the MCP server](#ai-coding-agents-and-the-mcp-server)
    - [Command line and CI](#command-line-and-ci)
  - [Organization-managed telemetry](#organization-managed-telemetry)
  - [Checking what is sent](#checking-what-is-sent)

## What is collected

The AppMap code editor extensions and the AppMap CLI send usage telemetry: which features and commands are used (including command-line arguments), errors and crashes, product, IDE and operating system versions, and details about the project, such as its path and repository URL. Events are tied together by a hashed machine identifier.

Usage telemetry is separate from your AppMap Data, and turning it off does not change how recording, indexing, Navie, or the MCP server work. It also does not stop the other ways AppMap Data can leave your machine. When you ask [Navie](/docs/using-navie-ai/) a question, it sends the relevant traces and code to the LLM provider you configured. The MCP server returns query results to the agent that called it, and the agent passes them to its own model.

Telemetry is on by default. Each way of using AppMap has its own switch, described below. If you use AppMap both from your editor and through an agent, turn it off in both places.

## Turning telemetry off

### Visual Studio Code

The AppMap extension follows VS Code's own telemetry setting. To turn it off, open **Settings**, search for `telemetry.telemetryLevel`, and set it to `off`, or add this to your `settings.json`:

```json
{
  "telemetry.telemetryLevel": "off"
}
```

With this setting, the extension sends no telemetry, and it passes the opt-out on to the AppMap CLI processes it starts (the indexer, the scanner, and the Navie backend).

The opt-out does **not** reach MCP servers listed in `.vscode/mcp.json`. AppMap adds those entries, but VS Code and your chat agent start the servers, not the AppMap extension. To turn telemetry off for them too, add an `env` entry to each AppMap server in `.vscode/mcp.json`:

```json
{
  "servers": {
    "appmap": {
      "command": "appmap",
      "args": ["query", "mcp"],
      "env": { "APPMAP_TELEMETRY_DISABLED": "1" }
    }
  }
}
```

### JetBrains IDEs

The first time you use AppMap in a project, the plugin shows a notification about usage statistics with an **Opt out** button. To change the setting later, open **Settings** (**Preferences** on macOS), go to **Tools** &rarr; **AppMap**, and clear **Enable telemetry**.

The setting applies to the whole IDE, not one project. The plugin passes it on to the AppMap CLI processes it starts.

### AI coding agents and the MCP server

When an AI coding agent uses AppMap, it runs the `appmap` CLI directly: it starts the MCP server with `appmap query mcp`, and it may run other commands such as `appmap index` from its shell. These processes don't read your IDE settings. Instead, set the `APPMAP_TELEMETRY_DISABLED` environment variable to `1`, `true`, or `yes`.

The simplest way to cover everything the agent starts is to set the variable in your shell profile, so the agent inherits it:

```sh
export APPMAP_TELEMETRY_DISABLED=1
```

If you'd rather set it only for the agent, set it in the agent's own configuration. For **Claude Code**, add it to the `env` section of `~/.claude/settings.json` (or a project's `.claude/settings.json`). Claude Code passes it to the commands it runs and to the MCP servers it starts:

```json
{
  "env": {
    "APPMAP_TELEMETRY_DISABLED": "1"
  }
}
```

To set it only for the MCP server, pass it when you register the server:

```console
$ claude mcp add appmap -e APPMAP_TELEMETRY_DISABLED=1 -- appmap query mcp
```
{: .example-code}

For **other MCP clients**, add an `env` entry next to `command` and `args` in the client's MCP configuration:

```json
{
  "mcpServers": {
    "appmap": {
      "command": "appmap",
      "args": ["query", "mcp"],
      "env": { "APPMAP_TELEMETRY_DISABLED": "1" }
    }
  }
}
```

An `env` entry in an MCP configuration only covers the MCP server. If the agent also runs `appmap` commands from its shell, set the variable in the shell profile or the agent's environment too.

See [AppMap MCP Server](/docs/reference/appmap-mcp) for more about configuring MCP clients.

### Command line and CI

The [AppMap CLI](/docs/reference/appmap-client-cli) and the AppMap scanner read the same variable. Set `APPMAP_TELEMETRY_DISABLED=1` in your shell profile, or in the environment of your CI job:

```yaml
# GitHub Actions
env:
  APPMAP_TELEMETRY_DISABLED: 1
```

## Organization-managed telemetry

An organization can send AppMap telemetry to its own Splunk instance instead of AppMap's, by deploying the plugin with an `appMap.telemetry` setting that names a Splunk endpoint. When that setting is present, the IDE plugins send telemetry to that Splunk endpoint regardless of the user's opt-out, because the organization's own telemetry policy applies. In that case, ask your administrator about the setting.

## Checking what is sent

Set `APPMAP_TELEMETRY_DEBUG=1` to have the AppMap CLI print each telemetry event to standard error. This works with telemetry disabled too: the CLI prints the events it would have sent, and sends nothing.

In VS Code, starting the editor with `APPMAP_TELEMETRY_DEBUG=1` in its environment also adds an **AppMap: Telemetry** output channel, which shows which telemetry backend the extension is using.
