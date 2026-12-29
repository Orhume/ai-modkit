# AI ModKit

**An open-source modding framework for customizing and extending AI application interfaces.**

AI ModKit is an early-stage project exploring a shared, extensible way to customize supported AI applications. It aims to give users more control over their AI interfaces and give developers a consistent foundation for building and distributing modifications.

> **Project status:** Planning and architecture. The repository currently contains project documentation; a working runtime or browser extension has not yet been released.

## Why AI ModKit?

AI applications are becoming everyday workspaces, but their interfaces are generally difficult to customize beyond the options provided by each vendor. Existing themes, browser styles and userscripts can solve individual problems, but they often lack a common package format, lifecycle, compatibility model and developer experience.

AI ModKit aims to explore a more structured alternative:

- **One framework, multiple platforms:** platform-specific adapters connect different AI applications to a shared framework.
- **Modular customization:** modifications are independently packaged and managed.
- **Developer-friendly:** documented contracts and tooling make it easier to create and share mods.
- **Local-first by design:** user configuration should remain under the user's control.
- **Safety-conscious:** mods should declare capabilities and permissions, and incompatible mods should fail safely.

## Project direction

The initial direction is to build a browser-based proof of concept for ChatGPT, then investigate Claude and additional platforms. Desktop and terminal applications require separate integration strategies and will be evaluated individually.

The proposed architecture has five main parts:

1. **Mod Manager** — install, enable, disable, configure and remove modifications.
2. **Core Runtime** — validate packages, manage lifecycle, resolve compatibility and handle failures.
3. **Mod API / SDK** — documented contracts that mod authors use.
4. **Platform Adapters** — platform-specific detection and integration.
5. **Mod Registry** — discover and distribute versioned modifications.

See [Architecture](docs/architecture.md) for the current proposal and [Roadmap](docs/roadmap.md) for planned milestones.

## Initial scope

The first milestone is deliberately narrow: prove that a supported browser platform can be detected and a compatible, independently packaged declarative modification can be loaded and disabled safely.

The initial proof of concept is expected to explore:

- ChatGPT web integration
- A validated mod manifest
- A small runtime and lifecycle manager
- CSS-based theme and layout modifications
- Enable/disable controls and persistent local settings
- Compatibility checks and graceful failure

These are goals, not currently implemented features.

## Repository structure

```text
ai-modkit/
├── docs/
│   ├── decisions/
│   ├── architecture.md
│   ├── roadmap.md
│   └── security.md
├── README.md
└── CONTRIBUTING.md
```

The implementation structure will be introduced when the technical choices for the first prototype are finalized.

## Current status

| Area | Status |
|---|---|
| Product concept | Defined |
| Initial architecture | Proposed |
| Roadmap | Drafted |
| Security principles | Drafted |
| Mod manifest specification | Not yet finalized |
| Browser extension | Not yet implemented |
| Runtime and SDK | Not yet implemented |
| Platform adapters | Not yet implemented |
| Registry | Future milestone |

## Contributing

The project is in its early design stage. Feedback on architecture, platform integration, compatibility, security and developer experience is welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a proposal.

## License

No license has been selected yet. Until a license is added, the repository should be treated as having no granted open-source reuse permissions.
