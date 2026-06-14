# Data Model: MVP Dashboard

## Entities

### `User`
- **Fields**:
  - `id`: String (UUID), Primary Key
  - `email`: String, Unique
  - `passwordHash`: String
  - `createdAt`: DateTime
- **Relationships**:
  - Has exactly one `Property` (1-to-1).

### `Property`
- **Fields**:
  - `id`: String (UUID), Primary Key
  - `userId`: String (Foreign Key to `User`), Unique
  - `name`: String
  - `address`: String?
  - `totalValue`: Decimal (High precision)
  - `downPayment`: Decimal (High precision)
  - `fgtsValue`: Decimal? (High precision)
  - `subsidyValue`: Decimal? (High precision)
  - `createdAt`: DateTime
- **Validation Rules**:
  - `downPayment` + `fgtsValue` + `subsidyValue` + `FinancingContract.financedAmount` MUST be less than or equal to `totalValue`.
- **Relationships**:
  - Belongs to one `User`.
  - Has many `ConstructorInstallment`s (1-to-Many).
  - Has zero or one `FinancingContract` (1-to-1).

### `ConstructorInstallment`
- **Fields**:
  - `id`: String (UUID), Primary Key
  - `propertyId`: String (Foreign Key to `Property`)
  - `originalValue`: Decimal
  - `dueDate`: DateTime
  - `paymentDate`: DateTime?
  - `status`: Enum (`PENDING`, `PAID`)
  - `correctionIndex`: Enum (`INCC`, `NONE`)
  - `createdAt`: DateTime
- **Relationships**:
  - Belongs to one `Property`.

### `FinancingContract`
- **Fields**:
  - `id`: String (UUID), Primary Key
  - `propertyId`: String (Foreign Key to `Property`), Unique
  - `bankName`: String
  - `amortizationSystem`: Enum (`SAC`, `PRICE`)
  - `termInMonths`: Int
  - `interestRateAnnual`: Decimal
  - `financedAmount`: Decimal
- **Relationships**:
  - Belongs to one `Property`.

### `InccRate` (System Table)
- **Fields**:
  - `id`: String (UUID), Primary Key
  - `referenceMonth`: DateTime (YYYY-MM)
  - `ratePercentage`: Decimal
  - `updatedAt`: DateTime
- **Note**: Used as a local cache for the external BCB API.