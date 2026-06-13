<!--
Sync Impact Report:
- Version change: 0.0.0 -> 1.0.0
- Modified principles:
  - [PRINCIPLE_1_NAME] -> I. Modular "ERP for the Home" Design
  - [PRINCIPLE_2_NAME] -> II. Single Source of Truth
  - [PRINCIPLE_3_NAME] -> III. Progressive Disclosure
  - [PRINCIPLE_4_NAME] -> IV. Idiomatic & Robust Tech Stack
  - [PRINCIPLE_5_NAME] -> V. Bilingual Domain Strategy
- Added sections:
  - Technical & Architectural Standards
  - Development & Delivery Workflow
- Removed sections: None
- Templates requiring updates: 
  - .specify/templates/plan-template.md (✅ checked)
  - .specify/templates/spec-template.md (✅ checked)
  - .specify/templates/tasks-template.md (✅ checked)
- Follow-up TODOs: None
-->
# MyRoof Constitution

## Core Principles

### I. Modular "ERP for the Home" Design
The platform must be strictly modular, dividing concerns logically (e.g., Finance, Construction, Modules for Documents, Furniture, Maintenance) so users only see the data they need at a given time. All features must map back to tracking the home's lifecycle.

### II. Single Source of Truth
All financial, documentary, and operational data for the property must be centralized. Implementations must avoid fragmented state and ensure that the dashboard correctly aggregates metrics (like Total Invested, Outstanding Balance) from all modules without discrepancies.

### III. Progressive Disclosure
Provide a high-level MVP dashboard first. Complex tracking (e.g., Superlógica integrations, Open Finance) should be built as progressive enhancements (Premium Features) over a solid, functional baseline.

### IV. Idiomatic & Robust Tech Stack
Strictly adhere to Nuxt 4 (Vue 3), TypeScript, Pinia, TailwindCSS, and Shadcn Vue on the frontend. Use PostgreSQL for the database. Maintain strict type safety across all components and state management.

### V. Bilingual Domain Strategy
Code implementations (variables, functions, API boundaries) MUST use English conventions for standard development, while user-facing UI, content, and specific domain terms (e.g., FGTS, INCC, IPTU) must be presented in Portuguese as per the project specification.

## Technical & Architectural Standards
- **Tech Stack**: Nuxt 4 (Vue 3), TypeScript, Pinia, TailwindCSS, Shadcn Vue, PostgreSQL.
- **Infrastructure**: Docker containers managed and deployed via Coolify.
- **Code Language**: Business logic, variables, and models MUST use English. User interface (UI text) MUST be in Portuguese (pt-BR).

## Development & Delivery Workflow
- Development focuses first on the MVP, starting with the core Dashboard and Property/Finance modules.
- New features should follow the lifecycle: Specification -> Planning -> Implementation -> Validation.
- The project will expand incrementally towards Premium integrations (Open Finance, Superlógica).

## Governance
- This Constitution serves as the ultimate source of truth for architectural and product decisions.
- Any change to the core tech stack or project scope MUST be reflected in an amendment to this document.
- Follow `myroof.md` as the definitive functional specification.

**Version**: 1.0.0 | **Ratified**: 2026-06-13 | **Last Amended**: 2026-06-13
