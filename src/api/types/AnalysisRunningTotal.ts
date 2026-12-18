import * as core from '../../core';

/**
 * Cumulative LLM cost of running post-call analysis on this conversation.
 */
export interface AnalysisRunningTotal {
  price?: number;
  charge?: number;
  runs?: number;
  pricePerFeature?: Record<string, number>;
  chargePerFeature?: Record<string, number>;
}
/**
 * zurg schema for the AnalysisRunningTotal model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisRunningTotal: core.serialization.Schema<any, AnalysisRunningTotal> =
  core.serialization.object({
    price: core.serialization.number().optional(),
    charge: core.serialization.number().optional(),
    runs: core.serialization.number().optional(),
    pricePerFeature: core.serialization.property(
      'price_per_feature',
      core.serialization
        .record(core.serialization.string(), core.serialization.number())
        .optional(),
    ),
    chargePerFeature: core.serialization.property(
      'charge_per_feature',
      core.serialization
        .record(core.serialization.string(), core.serialization.number())
        .optional(),
    ),
  });
export const analysisRunningTotalResponse = analysisRunningTotal;
export const analysisRunningTotalRequest = analysisRunningTotal;
