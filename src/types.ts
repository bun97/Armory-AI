/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  baseRate: number; // in USD
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  rate: number;
  prefix: string;
  suffix: string;
  tariff: number;
}

export interface PricingMatrix {
  baseRates: { [key: string]: number };
  discountMultiplier: number;
  currencies: { [key: string]: CurrencyConfig };
}

export interface BentoItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  illustrationType: 'security' | 'workflow' | 'scale' | 'mining';
}
