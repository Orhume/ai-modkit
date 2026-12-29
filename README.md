# AI ModKit

**An open-source modding framework for customizing and extending AI application interfaces.**

AI ModKit explores a shared, extensible way to customize supported AI applications. It aims to give users more control over their AI interfaces and give developers a consistent foundation for building and distributing modifications.

> **Project status:** Early implementation scaffold. The repository contains project documentation and the initial browser-extension workspace. The mod runtime, platform adapter and package loader are not yet implemented.

## Why AI ModKit?

AI applications are becoming everyday workspaces, but their interfaces are generally difficult to customize beyond the options provided by each vendor. Existing themes, browser styles and userscripts can solve individual problems, but they often lack a common package format, lifecycle, compatibility model and developer experience.

AI ModKit aims to explore a more structured alternative:

- **One framework, multiple platforms:** platform-specific adapters connect different AI applications to a shared framework.
- **Modular customization:** modifications are independently packaged and managed.
- **Developer-friendly:** documented contracts and tooling make it easier to create and share mods.
- **Local-first by design:** user configuration should remain under the user's control.
- **Safety-conscious:** mods should declare capabilities and permissions, and incompatible mods should fail safely.

## Project direction

The first implementation target is a browser extension for **Chrome and Microsoft Edge**, beginning with ChatGPT web. The architecture should remain portable enough to evaluate Firefox and other browser-based AI applications later. Desktop and terminal applications require separate integration strategies.

## Architecture

The proposed system has five main parts:

1. **Mod Manager** — install, enable, disable, configure and remove modifications.
2. **Core Runtime** — validate packages, manage lifecycle, resolve compatibility and handle failures.
3. **Mod API / SDK** — documented contracts that mod authors use.
4. **Platform Adapters** — platform-specific detection and integration.
5. **Mod Registry** — discover and distribute versioned modifications.

See [Architecture](docs/architecture.md), [Roadmap](docs/roadmap.md) and [Security Principles](docs/security.md).

## Technology

| Area | Choice |
|---|---|
| Language | TypeScript |
| Browser extension framework | WXT |
| UI | React |
| Build tooling | Vite, managed through WXT |
| Package manager | pnpm |
| Testing | Vitest (planned) |
| Initial browsers | Chrome and Microsoft Edge |

WXT is built around Vite and provides extension-specific entrypoints, manifest generation and development workflows. The core framework packages should remain independent of browser-extension APIs so future hosts can reuse the shared contracts and logic.

## Repository structure

```text
ai-modkit/
├── apps/
│   └── extension/       # WXT browser extension
├── packages/            # Shared framework packages (introduced incrementally)
├── docs/
│   └── decisions/       # Architecture Decision Records
├── CONTRIBUTING.md
├── LICENSE
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

## Current status

| Area | Status |
|---|---|
| Product concept and direction | Defined |
| Initial architecture and roadmap | Documented |
| Licence | Apache-2.0 |
| Toolchain scaffold | Added |
| Browser extension shell | Initial scaffold |
| Mod manifest specification | Not finalized |
| Core runtime and SDK | Not implemented |
| ChatGPT adapter | Not implemented |
| Claude adapter | Future feasibility work |
| Registry | Future milestone |

## Getting started

Requirements: Node.js 20.19+ or 22.12+, and pnpm 9+.

```bash
pnpm install
pnpm dev
```

The extension scaffold is configured for Chrome by default. Use the WXT commands in the root package scripts to build or launch the development browser. See [apps/extension/README.md](apps/extension/README.md) for details.

## Contributing

The project is in early development. Feedback on architecture, platform integration, compatibility, security and developer experience is welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a proposal.

## License

AI ModKit is licensed under the [Apache License 2.0](LICENSE). Unless otherwise stated, project contributions are offered under the same licence. Third-party dependencies and community mods may have their own licences.
