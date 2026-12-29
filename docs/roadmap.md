# AI ModKit — Roadmap

**Status:** Active draft  
**Planning baseline:** 2026-12-29

This roadmap describes intended milestones. Dates and scope are provisional and will be revised as implementation and platform research progress.

## Locked project decisions

- Licence: Apache-2.0.
- Language: TypeScript.
- Extension framework: WXT.
- UI: React.
- Build tooling: Vite through WXT.
- Package manager: pnpm.
- Initial browsers: Chrome and Microsoft Edge.
- Initial mod format: declarative manifests, settings and scoped CSS.

## Phase 0 — Research and specification

**Goal:** Turn the concept into implementable contracts.

- [x] Select the initial language and extension framework.
- [x] Select the initial browser targets.
- [x] Establish the licence.
- [ ] Define the initial manifest schema.
- [ ] Define the adapter contract and capability model.
- [ ] Define the first permission model.
- [ ] Record remaining architectural decisions as ADRs.

**Exit criteria:** Reviewed architecture, initial manifest draft and a technical feasibility report.

## Phase 1 — Browser proof of concept

**Goal:** Demonstrate a reversible customization on one platform.

- [x] Create the initial WXT + React workspace scaffold.
- [ ] Detect ChatGPT in a content script.
- [ ] Inject a minimal, scoped style modification.
- [ ] Add a reliable enable/disable mechanism.
- [ ] Persist local user preferences.
- [ ] Test behavior across navigation and page updates.
- [ ] Verify builds in Chrome and Edge.

**Exit criteria:** A user can enable and disable a simple visual modification without breaking the host interface.

## Phase 2 — Core runtime

**Goal:** Move from a hard-coded demonstration to package-driven loading.

- [ ] Validate mod manifests.
- [ ] Discover installed declarative mods.
- [ ] Check platform and framework compatibility.
- [ ] Implement activation and deactivation lifecycle.
- [ ] Handle conflicts and failures.
- [ ] Add automated tests and diagnostics.

**Exit criteria:** At least two independent sample mods can be managed by the same runtime.

## Phase 3 — Mod Manager

**Goal:** Make the framework usable without developer tools.

- [ ] Installed mods view.
- [ ] Enable and disable controls.
- [ ] Mod settings interface.
- [ ] Import and removal workflow.
- [ ] Compatibility and permission information.
- [ ] Local configuration management.

**Exit criteria:** A user can manage local mods through the extension interface.

## Phase 4 — Additional platform adapter

**Goal:** Validate that the architecture generalizes.

- [ ] Research Claude web integration.
- [ ] Implement a Claude adapter if technically feasible.
- [ ] Map supported capabilities.
- [ ] Test shared mods and platform-specific fallbacks.
- [ ] Document platform limitations.

**Exit criteria:** The framework supports at least two browser-based AI interfaces without coupling the core runtime to either platform.

## Phase 5 — Community distribution

**Goal:** Make mods discoverable and maintainable.

- [ ] Define a registry index format.
- [ ] Add package version and compatibility metadata.
- [ ] Document publishing and review expectations.
- [ ] Add update and integrity checks.
- [ ] Publish example mods.

**Exit criteria:** Users can discover and install reviewed, versioned mods from a documented source.

## Phase 6 — Developer ecosystem

**Goal:** Lower the barrier to creating high-quality mods.

- [ ] Publish a stable Mod SDK.
- [ ] Create a starter template or CLI.
- [ ] Add adapter development documentation.
- [ ] Build compatibility testing fixtures.
- [ ] Explore a visual mod authoring tool.
- [ ] Evaluate desktop and terminal integration paths.

**Exit criteria:** An external developer can build, test and publish a mod using documented tooling.

## First release boundary

The first public technical milestone should not include a marketplace, account system, cloud synchronization, arbitrary remote JavaScript execution or native desktop injection.

The initial objective is a small, secure, reversible browser customization powered by a reusable mod package format.
