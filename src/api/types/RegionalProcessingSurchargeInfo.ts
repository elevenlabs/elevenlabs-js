import * as core from '../../core';

export interface RegionalProcessingSurchargeInfo {
  /** The surcharge multiplier applied to this model's pricing (e.g. 1.1 for a 10% surcharge). */
  multiplier: number;
}
/**
 * zurg schema for the RegionalProcessingSurchargeInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const regionalProcessingSurchargeInfo: core.serialization.Schema<
  any,
  RegionalProcessingSurchargeInfo
> = core.serialization.object({
  multiplier: core.serialization.number(),
});
export const regionalProcessingSurchargeInfoResponse = regionalProcessingSurchargeInfo;
export const regionalProcessingSurchargeInfoRequest = regionalProcessingSurchargeInfo;
