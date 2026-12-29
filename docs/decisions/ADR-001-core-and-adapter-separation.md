# ADR-001: Separate the core runtime from platform adapters

- **Status:** Accepted as the initial architectural direction
- **Date:** 2026-12-29

## Context

AI applications expose different interfaces, integration points and platform constraints. A framework that embeds platform-specific selectors and behavior in its core would become difficult to extend and maintain. Changes to one platform could also destabilize unrelated integrations.

## Decision

Keep the core runtime independent of individual AI applications. Integrate each supported application through a platform adapter that implements shared contracts and advertises its supported capabilities.

The core should manage package validation, lifecycle, compatibility and user configuration. Adapters should handle platform detection and platform-specific integration.

## Consequences

**Positive**
- New platforms can be explored without redesigning the core.
- Platform-specific breakage is easier to isolate.
- Mods can target shared capabilities where available.
- Adapter behavior can be tested independently.

**Trade-offs**
- The adapter contract must be designed carefully.
- Not all platforms will support identical capabilities.
- Platform-specific mods and fallbacks may still be necessary.

## Revisit when

A prototype demonstrates that a proposed shared contract is too restrictive, or a target platform cannot support the adapter model safely.
