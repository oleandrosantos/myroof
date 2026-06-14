# Feature Specification: MVP Dashboard and System Setup

**Feature Branch**: `001-mvp-dashboard`

**Created**: 2026-06-13

**Status**: Draft

**Input**: User description: "baseado no nosso @myroof.md vamos criar as tasks para deixar o nosso sistema pronto, claro sempre respeitando as melhores praticas de desenvolvimento de software"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Property Registration (Priority: P1)

The user accesses the system for the first time and needs to register their property details, including basic info (name, address, units) and core financial values (property value, financing, down payment).

**Why this priority**: The entire system revolves around the property entity. Without a registered property, no dashboard metrics or subsequent modules can function.

**Independent Test**: Can be fully tested by creating a property record and verifying that the data is successfully stored and can be retrieved.

**Acceptance Scenarios**:

1. **Given** a new user account, **When** the user submits the property registration form with valid data, **Then** the property is created and the user is redirected to the dashboard.
2. **Given** the property registration form, **When** the user omits mandatory fields (like property value or name), **Then** the system displays validation errors.

---

### User Story 2 - Financial Tracking (Constructor & Financing) (Priority: P2)

The user needs to record their financial obligations, specifically the installments owed to the constructor and the bank financing details, to accurately reflect their debt and paid amounts.

**Why this priority**: The financial data feeds directly into the dashboard indicators. It is the second most critical piece of the "ERP" vision.

**Independent Test**: Can be tested by adding a list of constructor installments and financing terms to an existing property, and verifying the total calculations are accurate.

**Acceptance Scenarios**:

1. **Given** a registered property, **When** the user adds a constructor installment with original value and INCC correction, **Then** the system accurately calculates the current due value.
2. **Given** a registered property, **When** the user inputs their bank financing details (term, rate, system), **Then** the system calculates the projected debt evolution.

---

### User Story 3 - MVP Dashboard Metrics (Priority: P3)

The user views a consolidated dashboard that aggregates the property value, total invested, outstanding balance, and next upcoming installments, providing a quick financial snapshot.

**Why this priority**: This fulfills the core promise of the application, but it depends on the property and financial data being available (P1 and P2).

**Independent Test**: Can be tested by navigating to the dashboard and verifying that the aggregated numbers match the sum of the underlying property and financial records.

**Acceptance Scenarios**:

1. **Given** a property with registered financial data, **When** the user views the dashboard, **Then** they see the correct "Total Invested" and "Outstanding Balance" metrics.
2. **Given** upcoming installments, **When** the user views the dashboard, **Then** the "Next Constructor Installment" card displays the correct upcoming payment.

### Edge Cases

- What happens when the user attempts to add an installment that predates the property purchase date?
- **INCC Updates**: The system will automatically fetch the INCC index from an external API (e.g., BCB or FGV) monthly. For future installments where the index is not yet published, the system must apply the latest available index as an estimate until the actual index is released.
- **Financial Validation**: If the sum of financing, FGTS, down payment, and subsidies exceeds the total property value, the system MUST block the form submission and display a clear validation error to preserve data integrity.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to register and manage basic property details and values. (Strict limit of ONE property per user account for MVP).
- **FR-002**: System MUST allow users to input and track constructor installments, including status (pending/paid) and INCC corrections.
- **FR-003**: System MUST allow users to input bank financing details (SAC/Price, term, interest rate).
- **FR-004**: System MUST aggregate financial data to calculate Total Invested, Outstanding Balance, and Percentage Paid.
- **FR-005**: System MUST display a dashboard with high-level indicators and cards for upcoming payments.
- **FR-006**: System MUST securely manage user authentication and associate properties with the correct owner account.

### Key Entities

- **Property**: Represents the real estate asset (Name, Address, Area, Total Value, Down Payment, Financed Value).
- **Constructor Installment**: Represents a single payment due to the constructor (Original Value, Due Date, Payment Date, Status, Correction Index).
- **Financing Contract**: Represents the loan agreement (Bank, System, Term, Interest Rate, Financed Amount).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can successfully register a new property in under 3 minutes.
- **SC-002**: The dashboard renders the aggregated financial metrics instantly (under 1 second).
- **SC-003**: Financial calculations (Total Invested, Balance) are 100% accurate based on the inputted records.

## Assumptions

- We assume standard email/password authentication is sufficient for the MVP.
- We assume users have stable internet connectivity.
- We assume INCC correction calculations will initially rely on manual input or static estimates if a live API is not integrated for the MVP.
- Mobile responsiveness is expected as a standard web application requirement, though a native mobile app is out of scope for v1.
 is out of scope for v1.
