# AI ModKit — Architecture

**Status:** Initial proposal with implementation scaffold  
**Last updated:** 2026-12-29

This document describes the proposed architecture and current technical direction. It distinguishes the scaffold from functionality that has not yet been implemented.

## 1. Architectural goals

- Separate platform-specific integration from framework logic.
- Give mod authors stable, documented contracts.
- Support multiple AI applications without assuming they share the same UI implementation.
- Make mod installation, activation and removal predictable.
- Detect incompatibilities and fail safely.
- Keep the first release small enough to validate the architecture.

## 2. Technology decisions

- **TypeScript** is the primary language for shared contracts, runtime and extension code.
- **WXT** manages browser-extension entrypoints, manifest generation and development/build workflows.
- **React** is used for the extension's user interface.
- **Vite** is used through WXT for development and bundling.
- **pnpm** manages the workspace.
- **Chrome and Microsoft Edge** are the first browser targets.

The framework's core packages must not depend on WXT, React or browser globals. Those belong to the extension host and UI layers.

## 3. System overview

```mermaid
flowchart TD
    UI[React Mod Manager] --> Host[WXT Extension Host]
    Host --> Runtime[Core Runtime - planned]
    Runtime --> Contracts[Mod API and Contracts - planned]
    Runtime --> Security[Validation and Permissions - planned]
    Contracts --> Adapters[Platform Adapters - planned]
    Adapters --> ChatGPT[ChatGPT Web - planned]
    Adapters --> Claude[Claude Web - future]
    Runtime --> Mods[Declarative Mod Packages - planned]
    Registry[Mod Registry - future] -. discovery and updates .-> UI
```

The current scaffold establishes the WXT host and React UI entrypoint. The runtime, contracts, security layer, adapters and registry in this diagram are planned components, not implemented features.

## 4. Architectural boundaries

### Extension host

The WXT application owns browser-specific concerns:
- Extension manifest and permissions.
- Content-script and background entrypoints.
- Browser storage and messaging.
- Popup or options/dashboard UI.
- Build and packaging.

### Core runtime

A future framework package will own:
- Package discovery and manifest validation.
- Framework/platform compatibility checks.
- Dependency and activation ordering.
- Activation/deactivation lifecycle.
- Diagnostics and failure handling.

The core must not import WXT modules, React components or platform DOM selectors.

### Mod API and contracts

The API defines supported operations available to mods. It should expose capabilities rather than platform internals.

Potential capability groups:
- Theme tokens and visual settings.
- Layout preferences.
- Supported UI extension points.
- Notifications and user-facing status.
- Persistent mod-specific settings.

### Platform adapters

Each adapter translates shared framework operations into platform-specific behavior. An adapter should define:
- Stable platform identifier.
- Platform detection.
- Initialization and disposal.
- Supported capabilities.
- Compatibility information.
- Platform-specific UI integration.

Adapters must not assume selectors or markup remain stable across vendor updates. Prefer semantic attributes and accessible roles where possible; isolate unavoidable selectors in adapter-specific code.

### React interface

React is limited to the extension's management UI. It should communicate with the extension host through explicit interfaces and should not be imported into the core runtime.

### Mod registry

The registry is a future distribution layer. The first iteration can use a versioned Git repository or static index rather than requiring a custom backend.

## 5. Mod package model

A mod should have a manifest describing its identity and requirements. The exact schema is not finalized.

The initial format should favor declarative metadata, validated settings and scoped CSS. Arbitrary third-party executable JavaScript is outside the initial scope.

## 6. Platform compatibility

A shared API does not imply identical capabilities across platforms. Each adapter should advertise its supported capability set. Mods should declare required capabilities and handle optional capabilities gracefully.

The first browser proof of concept targets ChatGPT web in Chrome and Edge. Claude web is a subsequent feasibility candidate. MiniMax Code and other desktop or terminal applications need separate integration strategies and may require native configuration adapters rather than browser DOM integration.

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

## 8. Security boundary

The extension should use a restrictive Content Security Policy and should not download arbitrary executable code for execution. The first mod format should favor validated declarative configuration and CSS over arbitrary third-party JavaScript. See [Security Principles](security.md).

## 9. Open design questions

- Final manifest schema and semantic-versioning policy.
- Exact Mod API and capability negotiation.
- Browser compatibility and testing matrix.
- Selector and UI-extension-point strategy for each adapter.
- Mod dependency and conflict resolution.
- Permission prompts and trust model.
- Registry format, signing and update verification.
- Whether advanced script mods should be supported, and under what isolation model.

Resolve these through small prototypes and record decisions as ADRs in `docs/decisions/`.
