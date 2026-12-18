import * as core from '../../core';
import { Currency, currency } from './Currency';

/**
 * Currency/amount pair.
 */
export interface Price {
  amount: string;
  currency: Currency;
}
/**
 * zurg schema for the Price model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const price: core.serialization.Schema<any, Price> = core.serialization.object({
  amount: core.serialization.string(),
  currency: core.serialization.lazy(() => currency),
});
export const priceResponse = price;
export const priceRequest = price;
