export type Currency = 'INR' | 'USD' | 'EUR';
export type Billing  = 'monthly' | 'annual';
export type Tier     = 'starter' | 'pro' | 'enterprise';

const BASE_PRICES: Record<Tier, number> = {
  starter:    999,
  pro:        2499,
  enterprise: 5999,
};

const TARIFFS: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

const ANNUAL_DISCOUNT = 0.8;

export function computePrice(
  tier: Tier, 
  currency: Currency, 
  billing: Billing
): string {
  const base    = BASE_PRICES[tier];
  const tariff  = TARIFFS[currency];
  const discount = billing === 'annual' ? ANNUAL_DISCOUNT : 1;
  const value   = Math.round(base * tariff * discount);
  const symbol  = CURRENCY_SYMBOLS[currency];
  return `${symbol}${value.toLocaleString()}`;
}
