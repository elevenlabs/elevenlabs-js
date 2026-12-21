import * as core from '../../core';

export interface StudioTextStyleOutlineModel {
  enabled: boolean;
  color: string;
  opacity: number;
  width: number;
}
/**
 * zurg schema for the StudioTextStyleOutlineModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const studioTextStyleOutlineModel: core.serialization.Schema<
  any,
  StudioTextStyleOutlineModel
> = core.serialization.object({
  enabled: core.serialization.boolean(),
  color: core.serialization.string(),
  opacity: core.serialization.number(),
  width: core.serialization.number(),
});
export const studioTextStyleOutlineModelResponse = studioTextStyleOutlineModel;
export const studioTextStyleOutlineModelRequest = studioTextStyleOutlineModel;
