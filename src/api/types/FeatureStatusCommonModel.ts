import * as core from '../../core';

export interface FeatureStatusCommonModel {
  enabled?: boolean;
  used?: boolean;
}
/**
 * zurg schema for the FeatureStatusCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const featureStatusCommonModel: core.serialization.Schema<any, FeatureStatusCommonModel> =
  core.serialization.object({
    enabled: core.serialization.boolean().optional(),
    used: core.serialization.boolean().optional(),
  });
export const featureStatusCommonModelResponse = featureStatusCommonModel;
export const featureStatusCommonModelRequest = featureStatusCommonModel;
