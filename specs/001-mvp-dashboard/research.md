# Research & Architecture Decisions: MVP Dashboard

## Database Access Layer (ORM)

**Decision**: Prisma ORM

**Rationale**: While the constitution mandates PostgreSQL, it does not specify an ORM. Prisma is the industry standard for TypeScript projects. It provides excellent type safety, an intuitive schema definition language (`schema.prisma`), and seamless integration with Nuxt 4 server routes. It simplifies migrations and ensures that database queries are fully typed from end to end.

**Alternatives considered**: Drizzle ORM (also excellent, but Prisma has a slightly lower barrier to entry for standard CRUD MVPs), raw SQL/pg (rejected due to lack of type safety and higher maintenance overhead).

## Testing Framework

**Decision**: Vitest for Unit/Integration tests, Playwright for E2E tests.

**Rationale**: Vitest is native to the Vite ecosystem (which powers Nuxt) and provides lightning-fast execution and native TypeScript support without complex configuration. Playwright is chosen for E2E testing to cover the critical user scenarios (e.g., submitting the property registration form) in a real browser environment.

**Alternatives considered**: Jest (slower, requires transpilation setup for Vite/Nuxt), Cypress (similar to Playwright, but Playwright currently offers better developer experience and speed in many modern web stacks).

## External API Integration (INCC)

**Decision**: Implement a background cron job or a scheduled Nuxt server task (using `nitro-tasks` or similar) to fetch and cache the INCC rate from the Banco Central do Brasil (BCB) open API (SGS - Sistema Gerenciador de Séries Temporais).

**Rationale**: The specification requires automatic fetching of the INCC index. Hitting the BCB API on every user request would be slow and prone to rate-limiting. Caching the value monthly in the database ensures fast dashboard rendering (meeting the < 1 second goal) and resilience against external API downtime.

**Alternatives considered**: Direct client-side fetching (rejected due to CORS and security/reliability issues), real-time server fetching per request (rejected due to performance impacts).

## Financial Calculation Engine

**Decision**: Centralize financial math in a backend service utility (`server/utils/finance.ts`) using a high-precision decimal library like `decimal.js` or `big.js`.

**Rationale**: JavaScript's native floating-point numbers are notoriously inaccurate for currency calculations (e.g., `0.1 + 0.2 = 0.30000000000000004`). Because the system mandates strict mathematical validation (sum of funding cannot exceed property value), precision is non-negotiable.

**Alternatives considered**: Using native `Number` with rounding (rejected due to risk of compounding precision errors in installment calculations).