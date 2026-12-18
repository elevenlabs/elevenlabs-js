import * as core from '../../core';

export interface StudioTextStyleShadowModel {
  enabled: boolean;
  color: string;
  opacity: number;
  blur: number;
  offsetX: number;
  offsetY: number;
}
/**
 * zurg schema for the StudioTextStyleShadowModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const studioTextStyleShadowModel: core.serialization.Schema<
  any,
  StudioTextStyleShadowModel
> = core.serialization.object({
  enabled: core.serialization.boolean(),
  color: core.serialization.string(),
  opacity: core.serialization.number(),
  blur: core.serialization.number(),
  offsetX: core.serialization.property('offset_x', core.serialization.number()),
  offsetY: core.serialization.property('offset_y', core.serialization.number()),
});
export const studioTextStyleShadowModelResponse = studioTextStyleShadowModel;
export const studioTextStyleShadowModelRequest = studioTextStyleShadowModel;
