import Decimal from 'decimal.js';
export { Decimal };

// Configure Decimal.js for financial math (rounding half up, 2 decimal places typically)
Decimal.set({ rounding: Decimal.ROUND_HALF_UP });

export function toDecimal(value: string | number | Decimal): Decimal {
  return new Decimal(value);
}

export function addDecimals(...values: (string | number | Decimal)[]): Decimal {
  return values.reduce((acc: Decimal, val) => acc.plus(toDecimal(val)), toDecimal(0));
}

export function subtractDecimals(a: string | number | Decimal, b: string | number | Decimal): Decimal {
  return toDecimal(a).minus(toDecimal(b));
}

export function isSumValid(total: Decimal, parts: Decimal[]): boolean {
  const sum = addDecimals(...parts);
  return sum.lessThanOrEqualTo(total);
}