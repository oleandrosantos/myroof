# Implementation Plan: MVP Dashboard and System Setup

**Branch**: `001-mvp-dashboard` | **Date**: 2026-06-13 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-mvp-dashboard/spec.md`

## Summary

This feature establishes the core of the MyRoof MVP. It allows users to register a single property, track financial obligations (constructor installments and financing), and view a consolidated dashboard with aggregated financial metrics (Total Invested, Outstanding Balance). The application will be built as a full-stack Nuxt 4 application using PostgreSQL for data persistence.

## Technical Context

**Language/Version**: TypeScript (Node.js 20+)

**Primary Dependencies**: Nuxt 4, Vue 3, Pinia, TailwindCSS, Shadcn Vue, Prisma ORM (for DB access)

**Storage**: PostgreSQL

**Testing**: Vitest (Unit), Playwright (E2E)

**Target Platform**: Web Application (Mobile-responsive web)

**Project Type**: Full-stack Web Application

**Performance Goals**: Dashboard renders instantly (< 1 second)

**Constraints**: Strict data validation; sum of funding sources cannot exceed total property value. Only one property per user for the MVP.

**Scale/Scope**: Initial MVP for early adopters.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Modular "ERP for the Home" Design**: Pass. The plan focuses solely on the Property/Finance and Dashboard modules.
- **II. Single Source of Truth**: Pass. PostgreSQL will act as the single source, preventing fragmented state.
- **IV. Idiomatic & Robust Tech Stack**: Pass. Strict adherence to Nuxt 4, Vue 3, TypeScript, Pinia, TailwindCSS, and PostgreSQL.
- **V. Bilingual Domain Strategy**: Pass. Code logic will use English, while the UI will be in pt-BR.

## Project Structure

### Documentation (this feature)

```text
specs/001-mvp-dashboard/
├── plan.md              # This file
├── research.md          # Technical decisions and architecture notes
├── data-model.md        # Database schema definitions
├── quickstart.md        # Setup and validation scenarios
└── contracts/           # API interface definitions
    └── api.md
```

### Source Code (repository root)

```text
# Option: Nuxt Full-stack Application
/
├── prisma/
│   └── schema.prisma        # Database schema
├── server/
│   ├── api/                 # Nuxt API routes (Backend)
│   ├── models/              # Business logic / services
│   └── utils/               # Shared backend utilities
├── components/              # Vue components (Shadcn UI)
├── composables/             # Vue composables
├── pages/                   # Nuxt pages (Dashboard, Property Form)
├── stores/                  # Pinia state management
├── types/                   # Shared TypeScript definitions
└── tests/
    ├── e2e/                 # Playwright tests
    └── unit/                # Vitest tests
```

**Structure Decision**: A single Nuxt 4 full-stack project utilizing the `server/api` directory for backend routes and the root directories (`pages`, `components`) for the frontend.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |