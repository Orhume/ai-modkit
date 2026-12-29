# ADR-002: Start with declarative modifications

- **Status:** Accepted for the initial proof of concept
- **Date:** 2026-12-29

## Context

Community-created modifications introduce a trust boundary. Arbitrary third-party code can access page content, interfere with the host application or expose sensitive user data. Browser extension platforms also impose restrictions on remotely hosted executable code.

The first release needs to prove package discovery, validation and lifecycle management without introducing an unnecessarily broad execution model.

## Decision

The initial mod format will prioritize declarative manifests, validated settings and scoped CSS. The framework runtime itself will be bundled with the browser extension. The initial registry or package source will not distribute arbitrary executable JavaScript for the extension to evaluate.

Advanced scripting, if ever supported, requires a separate threat model, explicit permissions, platform-policy review and an isolation design.

## Consequences

**Positive**
- Smaller initial attack surface.
- Easier package validation and compatibility checks.
- Simpler review and clearer user expectations.
- Better fit for an initial theme and layout proof of concept.

**Trade-offs**
- Some advanced behaviors cannot be expressed in the first mod format.
- The SDK may need a later extension mechanism.
- CSS validation and scoping still require careful implementation.

## Revisit when

A concrete use case requires behavior that cannot be represented declaratively and a safe, policy-compliant execution model has been designed and reviewed.
