# Quickstart & Validation: MVP Dashboard

## Setup Instructions

Once implementation tasks are completed, the system can be run locally using the following commands:

1. **Install dependencies**: `npm install` (or `bun install`)
2. **Setup Database**:
   - Start PostgreSQL instance (e.g., via Docker).
   - Configure `.env` with `DATABASE_URL`.
   - Run migrations: `npx prisma migrate dev`.
3. **Start Nuxt Dev Server**: `npm run dev`.

## Manual Validation Scenarios

To verify the MVP meets the success criteria independently:

### Scenario 1: Financial Integrity Block
1. Create a test account and navigate to property registration.
2. Enter Property Value: `R$ 500.000,00`
3. Enter Down Payment: `R$ 100.000,00`
4. Enter FGTS: `R$ 50.000,00`
5. Attempt to add a Financing Contract of `R$ 400.000,00`.
6. **Expected Result**: System blocks the action and shows an error (100k + 50k + 400k = 550k, which exceeds 500k).

### Scenario 2: INCC Calculation
1. Register an installment of `R$ 1.000,00` due in the future.
2. Ensure the system table `InccRate` has a cached rate of `0.5%`.
3. View the dashboard.
4. **Expected Result**: The dashboard should show the upcoming installment value projected at `R$ 1.005,00`.

### Scenario 3: Dashboard Aggregation
1. Property Value: `R$ 500.000`
2. Down Payment: `R$ 100.000`
3. Add 2 Paid Installments: `R$ 5.000` each.
4. Add Financing: `R$ 350.000`
5. **Expected Result**:
   - Total Invested: `R$ 110.000` (Down payment + paid installments)
   - Outstanding Balance: `R$ 390.000` (500k - 110k)
   - Percentage Paid: `22%`