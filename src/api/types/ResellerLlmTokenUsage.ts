import * as core from '../../core';
import { LlmChargeType, llmChargeType } from './LlmChargeType';

export interface ResellerLlmTokenUsage {
  chargeType: LlmChargeType;
  /** Tokens, summed across models. */
  quantity: number;
}
/**
 * zurg schema for the ResellerLlmTokenUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerLlmTokenUsage: core.serialization.Schema<any, ResellerLlmTokenUsage> =
  core.serialization.object({
    chargeType: core.serialization.property(
      'charge_type',
      core.serialization.lazy(() => llmChargeType),
    ),
    quantity: core.serialization.number(),
  });
export const resellerLlmTokenUsageResponse = resellerLlmTokenUsage;
export const resellerLlmTokenUsageRequest = resellerLlmTokenUsage;
