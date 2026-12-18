import * as core from '../../core';

export interface ConvertProjectResponseModel {
  /** The status of the studio project conversion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the ConvertProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convertProjectResponseModel: core.serialization.Schema<
  any,
  ConvertProjectResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const convertProjectResponseModelResponse = convertProjectResponseModel;
export const convertProjectResponseModelRequest = convertProjectResponseModel;
