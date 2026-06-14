---
description: "Task list for MVP Dashboard and System Setup implementation"
---

# Tasks: MVP Dashboard and System Setup

**Input**: Design documents from `/specs/001-mvp-dashboard/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/api.md

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure.

- [x] T001 Initialize Nuxt 4 project in repository root
- [x] T002 [P] Install and configure Vue 3, Pinia, TailwindCSS, and Shadcn Vue
- [x] T003 [P] Install and configure Prisma ORM with PostgreSQL (`prisma/schema.prisma`)
- [x] T004 [P] Install and configure Vitest and Playwright for testing
- [x] T005 [P] Setup Decimal.js (or Big.js) for high-precision financial math

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

- [x] T006 Define `User` model in `prisma/schema.prisma` and run initial migration
- [x] T007 Implement basic email/password authentication framework in `server/api/auth`
- [x] T008 [P] Setup global error handling and API response mapping utility in `server/utils/error.ts`
- [x] T009 [P] Create financial calculation utility `server/utils/finance.ts` for safe decimal math
- [x] T010 [P] Define shared TypeScript interfaces in `types/index.ts` matching Prisma output

**Checkpoint**: Foundation ready - Authentication and DB structure in place.

---

## Phase 3: User Story 1 - Property Registration (Priority: P1) 🎯 MVP

**Goal**: Register property details and core financial values.
**Independent Test**: Fully tested by creating a property record and verifying successful storage.

### Tests for User Story 1

- [ ] T011 [P] [US1] Integration test for Property Creation API in `tests/unit/api.property.test.ts`
- [ ] T012 [P] [US1] E2E test for Property Registration form in `tests/e2e/property.spec.ts`

### Implementation for User Story 1

- [x] T013 [P] [US1] Add `Property` entity to `prisma/schema.prisma` (1-to-1 with User) and run migration
- [x] T014 [US1] Implement `POST /api/properties` route in `server/api/properties/index.post.ts` including financial limit validation
- [x] T015 [US1] Implement `GET /api/properties/current` route in `server/api/properties/current.get.ts`
- [x] T016 [P] [US1] Create Pinia store `stores/property.ts` to manage property state
- [x] T017 [US1] Create UI Form Component `components/property/RegistrationForm.vue`
- [x] T018 [US1] Create Nuxt Page `pages/property/new.vue` integrating the RegistrationForm

**Checkpoint**: Property Registration is fully functional.

---

## Phase 4: User Story 2 - Financial Tracking (Constructor & Financing) (Priority: P2)

**Goal**: Record financial obligations (constructor installments and financing).
**Independent Test**: Test by adding installments and financing terms to an existing property.

### Tests for User Story 2

- [ ] T019 [P] [US2] Integration tests for Installments API in `tests/unit/api.installments.test.ts`
- [ ] T020 [P] [US2] Integration tests for Financing API in `tests/unit/api.financing.test.ts`

### Implementation for User Story 2

- [x] T021 [P] [US2] Add `ConstructorInstallment` and `FinancingContract` to `prisma/schema.prisma` and run migration
- [x] T022 [US2] Implement `POST /api/installments` and `GET /api/installments` in `server/api/installments.ts`
- [x] T023 [US2] Implement `POST /api/financing` in `server/api/financing.ts`
- [x] T024 [P] [US2] Add Pinia store `stores/finance.ts` for installments and financing
- [x] T025 [US2] Create UI Components `components/finance/InstallmentForm.vue` and `components/finance/FinancingForm.vue`
- [x] T026 [US2] Create Nuxt Page `pages/finance/index.vue` to list and add financial records

**Checkpoint**: Financial records can be added to the property.

---

## Phase 5: User Story 3 - MVP Dashboard Metrics (Priority: P3)

**Goal**: View a consolidated dashboard aggregating financial metrics and upcoming installments.
**Independent Test**: Verify the aggregated numbers match the sum of the underlying property and financial records.

### Tests for User Story 3

- [ ] T027 [P] [US3] Unit test for Financial Aggregation utility in `tests/unit/finance.calc.test.ts`
- [ ] T028 [P] [US3] Integration test for Dashboard Metrics API in `tests/unit/api.dashboard.test.ts`
- [ ] T029 [P] [US3] E2E test for Dashboard view in `tests/e2e/dashboard.spec.ts`

### Implementation for User Story 3

- [ ] T030 [P] [US3] Add `InccRate` system table to `prisma/schema.prisma` and run migration
- [ ] T031 [US3] Implement scheduled server task/cron `server/tasks/fetch-incc.ts` to update `InccRate` from BCB API
- [ ] T032 [US3] Enhance `GET /api/installments` to calculate `currentValue` using `InccRate` cache
- [ ] T033 [US3] Implement `GET /api/dashboard/metrics` route in `server/api/dashboard/metrics.get.ts` to aggregate calculations
- [ ] T034 [P] [US3] Create Pinia store `stores/dashboard.ts`
- [ ] T035 [US3] Create UI Components `components/dashboard/MetricCard.vue` and `components/dashboard/InstallmentList.vue`
- [ ] T036 [US3] Create Nuxt Page `pages/index.vue` integrating dashboard components

**Checkpoint**: Full MVP flow is complete.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [x] T037 [P] Polish Shadcn Vue styling and ensure responsive layout across all pages
- [x] T038 Validate application against Manual Scenarios listed in `specs/001-mvp-dashboard/quickstart.md`
- [x] T039 Clean up unused Nuxt boilerplate components/pages

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately.
- **Foundational (Phase 2)**: Depends on Phase 1. BLOCKS all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational phase. Must be built incrementally (US1 -> US2 -> US3) because US2 requires a property (US1), and US3 requires both property and financial data (US1 & US2).

### Parallel Opportunities

- In **Phase 1**, package installations and initial configurations (T002-T005) can run concurrently.
- In **Phase 2**, basic utils and type definitions (T008-T010) can be created in parallel to the authentication setup.
- Within **each User Story**, tests can be written in parallel with schema updates and UI component scaffolding.

## Implementation Strategy

### MVP Incremental Delivery

1. **Foundation**: Build the Nuxt skeleton, Prisma DB, and Auth (T001-T010).
2. **Increment 1 (US1)**: Deliver Property Registration. Users can create an account and register a property. (T011-T018)
3. **Increment 2 (US2)**: Deliver Financial Tracking. Users can add financing and installments. (T019-T026)
4. **Increment 3 (US3)**: Deliver Dashboard. Aggregates data and handles INCC logic. (T027-T036)