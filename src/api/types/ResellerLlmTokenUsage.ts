import * as core from '../../core';
import { LlmChargeType, llmChargeType } from './LlmChargeType';
import { Llm, llm } from './Llm';

export interface ResellerLlmTokenUsage {
  chargeType: LlmChargeType;
  /** The LLM, as on your usage invoice; null for resellers not billed per model. */
  model?: Llm;
  /** Tokens. */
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
    model: core.serialization.lazy(() => llm).optional(),
    quantity: core.serialization.number(),
  });
export const resellerLlmTokenUsageResponse = resellerLlmTokenUsage;
export const resellerLlmTokenUsageRequest = resellerLlmTokenUsage;
