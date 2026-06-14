# API Contracts: Nuxt 4 Server Routes

This document outlines the JSON contracts for the Nuxt 4 backend (`server/api/*`).

## Properties

### `POST /api/properties`
Create a new property for the authenticated user.
**Request Body**:
```json
{
  "name": "Residencial MyRoof",
  "address": "Rua Exemplo, 123",
  "totalValue": 500000.00,
  "downPayment": 100000.00,
  "fgtsValue": 50000.00,
  "subsidyValue": 0
}
```
**Response (201 Created)**:
```json
{
  "id": "uuid",
  "name": "Residencial MyRoof"
}
```
*Note: Returns 400 Bad Request if financial validation fails.*

### `GET /api/properties/current`
Get the user's property (since it's 1-to-1).
**Response (200 OK)**:
```json
{
  "id": "uuid",
  "name": "Residencial MyRoof",
  "totalValue": 500000.00,
  "downPayment": 100000.00
}
```

## Constructor Installments

### `POST /api/installments`
Add a new installment.
**Request Body**:
```json
{
  "propertyId": "uuid",
  "originalValue": 2000.00,
  "dueDate": "2026-07-15T00:00:00.000Z",
  "status": "PENDING",
  "correctionIndex": "INCC"
}
```

### `GET /api/installments`
List all installments for the user's property. Includes the dynamically calculated `currentValue` based on the cached INCC rate.
**Response (200 OK)**:
```json
[
  {
    "id": "uuid",
    "originalValue": 2000.00,
    "currentValue": 2010.50,
    "dueDate": "2026-07-15T00:00:00.000Z",
    "status": "PENDING"
  }
]
```

## Financing Contract

### `POST /api/financing`
Create or update the financing contract.
**Request Body**:
```json
{
  "propertyId": "uuid",
  "bankName": "Caixa",
  "amortizationSystem": "SAC",
  "termInMonths": 360,
  "interestRateAnnual": 8.5,
  "financedAmount": 350000.00
}
```

## Dashboard Metrics

### `GET /api/dashboard/metrics`
Aggregated dashboard numbers.
**Response (200 OK)**:
```json
{
  "propertyValue": 500000.00,
  "totalInvested": 102000.00,
  "outstandingBalance": 398000.00,
  "percentagePaid": 20.4,
  "nextInstallments": [
    {
       "type": "CONSTRUCTOR",
       "dueDate": "2026-07-15",
       "value": 2010.50
    }
  ]
}
```