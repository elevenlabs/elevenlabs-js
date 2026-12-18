import * as core from '../../core';

/**
 * LLM cost of the most recent post-call analysis pass on this conversation.
 */
export interface AnalysisRunSnapshot {
  price?: number;
  charge?: number;
  pricePerFeature?: Record<string, number>;
  chargePerFeature?: Record<string, number>;
}
/**
 * zurg schema for the AnalysisRunSnapshot model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisRunSnapshot: core.serialization.Schema<any, AnalysisRunSnapshot> =
  core.serialization.object({
    price: core.serialization.number().optional(),
    charge: core.serialization.number().optional(),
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
export const analysisRunSnapshotResponse = analysisRunSnapshot;
export const analysisRunSnapshotRequest = analysisRunSnapshot;
