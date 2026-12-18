import * as core from '../../core';

export interface InternalSamplingConfigResponseModel {
  focus?: number;
  similarity?: number;
  stability?: number;
}
/**
 * zurg schema for the InternalSamplingConfigResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const internalSamplingConfigResponseModel: core.serialization.Schema<
  any,
  InternalSamplingConfigResponseModel
> = core.serialization.object({
  focus: core.serialization.number().optional(),
  similarity: core.serialization.number().optional(),
  stability: core.serialization.number().optional(),
});
export const internalSamplingConfigResponseModelResponse = internalSamplingConfigResponseModel;
export const internalSamplingConfigResponseModelRequest = internalSamplingConfigResponseModel;
