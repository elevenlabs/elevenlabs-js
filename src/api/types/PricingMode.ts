import * as core from '../../core';

export const PricingMode = {
  Fixed: 'fixed',
  Quote: 'quote',
} as const;

export type PricingMode = (typeof PricingMode)[keyof typeof PricingMode];

export const pricingMode: core.serialization.Schema<any, PricingMode> = core.serialization.enum_([
  'fixed',
  'quote',
]);
