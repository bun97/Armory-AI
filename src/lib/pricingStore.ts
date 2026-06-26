/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PricingMatrix } from '../types';

export const PRICING_MATRIX: PricingMatrix = {
  baseRates: {
    starter: 29,       // base rate in USD
    professional: 79,  // base rate in USD
    enterprise: 199,   // base rate in USD
  },
  discountMultiplier: 0.8, // 20% flat discount for annual billing
  currencies: {
    USD: { code: 'USD', symbol: '$', rate: 1.0, prefix: '$', suffix: '', tariff: 1.0 },
    EUR: { code: 'EUR', symbol: '€', rate: 0.92, prefix: '€', suffix: '', tariff: 0.95 },
    INR: { code: 'INR', symbol: '₹', rate: 83.5, prefix: '₹', suffix: '', tariff: 0.85 },
  }
};

type Subscriber = (billingCycle: 'monthly' | 'annual', currency: 'USD' | 'EUR' | 'INR') => void;

class PricingStore {
  private billingCycle: 'monthly' | 'annual' = 'monthly';
  private currency: 'USD' | 'EUR' | 'INR' = 'USD';
  private subscribers: Set<Subscriber> = new Set();

  getBillingCycle() {
    return this.billingCycle;
  }

  getCurrency() {
    return this.currency;
  }

  setBillingCycle(cycle: 'monthly' | 'annual') {
    if (this.billingCycle === cycle) return;
    this.billingCycle = cycle;
    this.notify();
  }

  setCurrency(curr: 'USD' | 'EUR' | 'INR') {
    if (this.currency === curr) return;
    this.currency = curr;
    this.notify();
  }

  subscribe(sub: Subscriber) {
    this.subscribers.add(sub);
    // Call initially to sync
    sub(this.billingCycle, this.currency);
    return () => {
      this.subscribers.delete(sub);
    };
  }

  private notify() {
    this.subscribers.forEach(sub => sub(this.billingCycle, this.currency));
  }

  calculatePrice(tierId: string): { formatted: string; raw: number; currencySymbol: string } {
    const base = PRICING_MATRIX.baseRates[tierId];
    if (base === undefined) {
      return { formatted: 'N/A', raw: 0, currencySymbol: '' };
    }

    const currConfig = PRICING_MATRIX.currencies[this.currency];
    const isAnnual = this.billingCycle === 'annual';

    // Compute price dynamically using multi-dimensional configuration matrix
    // Formula: Base Rate * (Annual Discount Multiplier if applicable) * Currency Exchange Rate * Currency Regional Tariff Adjustment
    const multiplier = isAnnual ? PRICING_MATRIX.discountMultiplier : 1.0;
    const rawValue = base * multiplier * currConfig.rate * currConfig.tariff;
    
    // Round logically for clean display
    let roundedValue = Math.round(rawValue);
    if (this.currency === 'INR') {
      // Round to nearest 10 for neat Indian pricing
      roundedValue = Math.round(roundedValue / 10) * 10;
    }

    const formatted = `${currConfig.prefix}${roundedValue.toLocaleString()}${currConfig.suffix}`;

    return {
      formatted,
      raw: roundedValue,
      currencySymbol: currConfig.symbol
    };
  }
}

export const pricingStore = new PricingStore();
export const currenciesList = Object.values(PRICING_MATRIX.currencies);
export const tiersList = [
  {
    id: 'starter',
    name: 'Starter Node',
    description: 'Perfect for exploring automated agent pipelines and custom workflow integrations.',
    features: [
      '3 Active AI Agents',
      '10,000 runs/month',
      'Standard workflow builder',
      'Secure local cache keys',
      'Community discord support'
    ],
    cta: 'Initialize Node',
    popular: false
  },
  {
    id: 'professional',
    name: 'Professional Cluster',
    description: 'Built for power users running mission-critical multi-agent neural configurations.',
    features: [
      'Unlimited Agents',
      '150,000 runs/month',
      'Advanced conditional logic',
      'Enterprise Guard sanitization',
      'Priority 1-hour SLA support',
      'Custom webhook integration'
    ],
    cta: 'Deploy Cluster',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise Grid',
    description: 'Custom orchestrations designed for hyper-scale corporate cloud networks.',
    features: [
      'Dedicated private cloud scale',
      'Unlimited runs/month',
      'Enterprise network isolation',
      'Custom LLM model fine-tuning',
      'Personal account strategist',
      'Custom contractual guarantees'
    ],
    cta: 'Initiate Contact',
    popular: false
  }
];
