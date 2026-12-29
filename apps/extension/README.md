# Browser Extension

This is the WXT + React host application for AI ModKit.

## Requirements

- Node.js 20.19+ (or a compatible newer LTS release)
- pnpm 9+

## Commands

Run from the repository root:

```bash
pnpm install
pnpm dev
pnpm dev:edge
pnpm build
pnpm build:edge
pnpm typecheck
```

WXT launches the configured development browser for the selected target. The initial content-script entrypoint matches ChatGPT at `https://chatgpt.com/*`.

## Current implementation status

This is a scaffold only. The popup renders a status screen, the background entrypoint starts, and the ChatGPT content script logs when a matching page is detected. No mod loading, DOM customization, persistent mod settings or platform adapter logic is implemented yet.
