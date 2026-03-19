# MXHook Docs

Documentation site for [MXHook](https://github.com/MXHook/mxhook) — open-source inbound email webhooks.

**Live:** [docs.mxhook.dev](https://docs.mxhook.dev)

## Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

## Deployment

Deployed to [Cloudflare Pages](https://pages.cloudflare.com) with the VitePress preset.

| Setting | Value |
|---------|-------|
| Framework preset | VitePress |
| Build command | `npx vitepress build` |
| Build output | `.vitepress/dist` |

## Structure

```
├── guide/
│   ├── introduction.md
│   ├── quick-start.md
│   ├── concepts.md
│   ├── installation/      # Docker, binary, configuration
│   ├── guides/            # MX records, domains, routing, webhooks, DLQ, replay
│   ├── enterprise/        # Advanced routing (regex, header conditions)
│   └── operations/        # Monitoring, security
├── api/                   # REST API reference
├── cli/                   # CLI command reference
└── .vitepress/
    ├── config.ts
    └── theme/
        ├── index.ts
        └── custom.css     # Dark theme, teal brand
```

## License

Apache 2.0
