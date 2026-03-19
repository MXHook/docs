# mxhook status

Show the health of all MXHook components.

## Usage

```bash
mxhook status [flags]
```

## Flags

| Flag | Default | Description |
|------|---------|-------------|
| `--api-url` | `http://localhost:8080` | MXHook API URL |

## Examples

Check local instance:

```bash
mxhook status
```

Check remote instance:

```bash
mxhook status --api-url http://mxhook.internal:8080
```
