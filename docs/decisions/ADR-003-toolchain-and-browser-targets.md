# ADR-003: Adopt WXT, TypeScript and React for the browser host

- **Status:** Accepted
- **Date:** 2026-12-29

## Context

AI ModKit needs a browser extension host for its first proof of concept. Building extension entrypoints, manifests, content scripts, background workers and packaging manually would add infrastructure work before the project validates its core idea.

The shared framework must also remain reusable outside the browser extension host in the future.

## Decision

- Use TypeScript as the primary language.
- Use WXT as the browser-extension framework.
- Use React for the extension's management interface.
- Use Vite through WXT for development and bundling.
- Use pnpm for workspace and package management.
- Target Chrome and Microsoft Edge first.

Keep framework contracts and future core packages independent of WXT, React and browser-specific APIs. Those dependencies belong in the extension host and UI layers.

## Consequences

**Positive**
- WXT provides extension-oriented entrypoints, manifest generation and development workflows.
- TypeScript gives shared contracts and APIs compile-time checking.
- React provides a component model for the management UI.
- Vite's development and bundling capabilities are available through WXT.
- Chrome and Edge provide a focused first compatibility target.

**Trade-offs**
- WXT conventions become part of the browser host.
- Browser-specific APIs still need adapter boundaries.
- Firefox compatibility must be tested before it is claimed.
- React should not be pulled into the core runtime.

## Revisit when

A native desktop host or another environment requires a different host framework, or a concrete limitation in WXT materially affects the project.
