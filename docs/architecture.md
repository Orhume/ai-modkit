# AI ModKit — Architecture

**Status:** Initial proposal  
**Last updated:** 2026-12-29

This document describes the proposed architecture. It is a design baseline, not a description of an implemented system. Decisions may change as prototypes reveal platform constraints.

## 1. Architectural goals

- Separate platform-specific integration from framework logic.
- Give mod authors stable, documented contracts.
- Support multiple AI applications without assuming they share the same UI implementation.
- Make mod installation, activation and removal predictable.
- Detect incompatibilities and fail safely.
- Keep the first release small enough to validate the architecture.

## 2. System overview

```mermaid
flowchart TD
    UI[Mod Manager] --> Runtime[Core Runtime]
    Runtime --> Contracts[Mod API and Contracts]
    Runtime --> Security[Validation and Permissions]
    Contracts --> Adapters[Platform Adapters]
    Adapters --> ChatGPT[ChatGPT Web]
    Adapters --> Claude[Claude Web]
    Adapters --> Other[Future Platforms]
    Runtime --> Mods[Installed Mod Packages]
    Registry[Mod Registry] -. discovery and updates .-> UI
```

The Mod Manager is the user-facing control surface. The Core Runtime validates and manages installed packages. Platform Adapters expose platform-specific capabilities through shared contracts. Mods use the Mod API rather than reaching directly into framework internals.

## 3. Core components

### Mod Manager

Responsibilities:
- List installed modifications.
- Enable and disable compatible mods.
- Display version and compatibility information.
- Collect and validate mod settings.
- Support installation, removal and export workflows.

The manager should not need to understand the internal DOM structure of each supported platform.

### Core Runtime

Responsibilities:
- Discover installed packages.
- Parse and validate manifests.
- Check platform and framework compatibility.
- Resolve dependencies and activation order.
- Manage activation and deactivation.
- Report errors and isolate failures where practical.

The runtime should depend on shared contracts, not on individual platform selectors.

### Mod API and contracts

The API defines the supported operations available to mods. It should expose capabilities rather than platform internals.

Potential capability groups:
- Theme tokens and visual settings
- Layout preferences
- Supported UI extension points
- Notifications and user-facing status
- Persistent mod-specific settings

The API must document which capabilities are optional and how unsupported capabilities are reported.

### Platform Adapters

Each adapter translates shared framework operations into platform-specific behavior.

An adapter should define:
- A stable platform identifier.
- Platform detection.
- Initialization and disposal.
- Supported capabilities.
- Compatibility information.
- Platform-specific UI integration.

Adapters must not assume that selectors or markup remain stable across vendor updates. Prefer semantic attributes and accessible roles where possible; isolate unavoidable selectors in adapter-specific code.

### Mod Registry

The registry is a future distribution layer. The first iteration can use a versioned Git repository or static index rather than requiring a custom backend.

A registry entry should eventually include package identity, version, supported platforms, compatibility range, permissions, source location, checksum and release notes.

## 4. Mod package model

A mod should have a manifest that describes its identity and requirements. The exact schema is not finalized.

Illustrative package layout:

```text
example-mod/
├── manifest.json
├── README.md
├── LICENSE
├── assets/
├── styles/
└── settings/
    └── schema.json
```

Potential manifest fields:

| Field | Purpose |
|---|---|
| schemaVersion | Manifest format version |
| id | Globally unique package identifier |
| name | Human-readable name |
| version | Mod version |
| description | Short explanation |
| author | Maintainer or author |
| platforms | Supported platform identifiers |
| framework | Compatible framework versions |
| type | Mod category |
| permissions | Requested capabilities |
| settings | Optional settings schema |

The final schema must be versioned and validated before the first public mod format is declared stable.

## 5. Proposed mod categories

- **Theme:** colours, typography, backgrounds and visual tokens.
- **Layout:** spacing, widths, navigation and supported layout options.
- **Enhancement:** supported interactions, shortcuts and productivity features.

These categories describe intended use, not separate execution privileges.

## 6. Platform compatibility

A shared API does not imply identical capabilities across platforms. Each adapter should advertise its supported capability set. Mods should declare the capabilities they require and handle optional capabilities gracefully.

The first browser proof of concept should target ChatGPT web. Claude web is a subsequent adapter candidate. MiniMax Code and other desktop or terminal applications need separate feasibility assessments and may require native configuration adapters rather than browser DOM integration.

## 7. Lifecycle

Proposed lifecycle:

1. Discover package.
2. Parse and validate manifest.
3. Check framework and platform compatibility.
4. Check requested permissions.
5. Resolve dependencies.
6. Prepare the mod.
7. Activate the mod.
8. Monitor errors and platform changes.
9. Deactivate and clean up when disabled or removed.

Activation must be reversible. A mod should clean up the styles, listeners and resources it adds.

## 8. Browser integration model

For browser-based platforms, the likely first implementation is a browser extension with a content script and a background/service-worker component. The content script handles page integration; the background component handles extension-level coordination and storage where needed.

The extension should use a restrictive Content Security Policy and should not download arbitrary executable code for execution. The first mod format should favor validated declarative configuration and CSS over arbitrary third-party JavaScript.

## 9. Open design questions

- Final manifest schema and semantic-versioning policy.
- Exact Mod API and capability negotiation.
- Browser support matrix.
- Selector and UI-extension-point strategy for each adapter.
- Mod dependency and conflict resolution.
- Permission prompts and trust model.
- Registry format, signing and update verification.
- Whether advanced script mods should be supported, and under what isolation model.

These questions should be resolved through small prototypes and recorded as Architecture Decision Records in `docs/decisions/`.
