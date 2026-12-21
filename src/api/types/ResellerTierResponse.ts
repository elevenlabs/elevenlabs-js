import * as core from '../../core';
import {
  ResellerTierResponseCurrency,
  resellerTierResponseCurrency,
} from './ResellerTierResponseCurrency';
import { ResellerTierEconomics, resellerTierEconomics } from './ResellerTierEconomics';

/**
 * A tier you can sell.
 */
export interface ResellerTierResponse {
  tierId: string;
  displayName: string;
  /** What the prices are in. The same for every tier on a ladder. */
  currency: ResellerTierResponseCurrency;
  /** A tier's prices and the limits shown on its tier card. */
  tierEconomics: ResellerTierEconomics;
}
/**
 * zurg schema for the ResellerTierResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerTierResponse: core.serialization.Schema<any, ResellerTierResponse> =
  core.serialization.object({
    tierId: core.serialization.property('tier_id', core.serialization.string()),
    displayName: core.serialization.property('display_name', core.serialization.string()),
    currency: core.serialization.lazy(() => resellerTierResponseCurrency),
    tierEconomics: core.serialization.property(
      'tier_economics',
      core.serialization.lazy(() => resellerTierEconomics),
    ),
  });
export const resellerTierResponseResponse = resellerTierResponse;
export const resellerTierResponseRequest = resellerTierResponse;
