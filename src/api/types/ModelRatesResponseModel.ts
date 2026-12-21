import * as core from '../../core';

export interface ModelRatesResponseModel {
  /** The cost multiplier for characters. */
  characterCostMultiplier: number;
  /** Discount multiplier applied to cost estimates. Defaults to 1.0 (no discount). */
  costDiscountMultiplier?: number;
}
/**
 * zurg schema for the ModelRatesResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const modelRatesResponseModel: core.serialization.Schema<any, ModelRatesResponseModel> =
  core.serialization.object({
    characterCostMultiplier: core.serialization.property(
      'character_cost_multiplier',
      core.serialization.number(),
    ),
    costDiscountMultiplier: core.serialization.property(
      'cost_discount_multiplier',
      core.serialization.number().optional(),
    ),
  });
export const modelRatesResponseModelResponse = modelRatesResponseModel;
export const modelRatesResponseModelRequest = modelRatesResponseModel;
