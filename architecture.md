# Architecture decisions

## ADR-001: Modular monolith first

Keep the first production version in one Next.js application with domain modules (`items`, `scoring`, `market`, `meta`, `i18n`, `admin`). Extract asynchronous workers only when workload, reliability, or deployment boundaries justify it. This avoids premature microservice complexity.

## ADR-002: PostgreSQL as source of truth

Store normalized game entities and market/community records in PostgreSQL. Preserve original pasted item text and parsed JSON for auditability and parser improvements. Version all game data and score-model configurations.

## ADR-003: Separate evidence from estimates

Never blend active listing prices, community suggestions, model estimates, and confirmed completed trades into one undifferentiated price. Store provenance, observed time, game version, currency, and confidence.

## ADR-004: Scoring must be explainable

A score is a versioned output of a scoring model, not an intrinsic truth. Store model version, build context, contributing modifiers, and explanation. Display independent item score separately from build-specific score.

## ADR-005: External market data is an adapter

Trade2 and third-party sources are adapters, not the database's foundation. Respect provider terms, rate limits, caching, and attribution. The product must degrade gracefully if a source changes or becomes unavailable.

## ADR-006: Accounts are delayed, authorization is not

The account UI can be deferred, but public write endpoints must not be exposed without authentication, authorization, moderation, and abuse protection. Owner privileges must be protected with MFA and auditable role changes.
