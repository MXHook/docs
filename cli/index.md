# CLI Reference

MXHook includes a command-line interface for starting the server and managing resources.

## Installation

The CLI is part of the `mxhook` binary. See [Binary installation](/guide/installation/binary) for download and build instructions.

## Commands

| Command | Description |
|---------|-------------|
| [`start`](/cli/start) | Start MXHook services (SMTP + API) |
| [`domain`](/cli/domain) | Manage domains |
| [`route`](/cli/route) | Manage routing rules |
| [`logs`](/cli/logs) | Tail message lifecycle log |
| [`replay`](/cli/replay) | Re-deliver a message |
| [`status`](/cli/status) | Show health of all components |

## Common Flags

Most commands that interact with the API accept these flags:

| Flag | Default | Description |
|------|---------|-------------|
| `--api-url` | `http://localhost:8080` | MXHook API URL |
| `--api-key` | — | API authentication key |

## Usage

```bash
mxhook <command> [flags]
```
