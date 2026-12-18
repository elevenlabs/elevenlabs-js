import * as core from '../../core';

export interface DubbingRenderResponseModel {
  version: number;
  renderId: string;
}
/**
 * zurg schema for the DubbingRenderResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingRenderResponseModel: core.serialization.Schema<
  any,
  DubbingRenderResponseModel
> = core.serialization.object({
  version: core.serialization.number(),
  renderId: core.serialization.property('render_id', core.serialization.string()),
});
export const dubbingRenderResponseModelResponse = dubbingRenderResponseModel;
export const dubbingRenderResponseModelRequest = dubbingRenderResponseModel;
