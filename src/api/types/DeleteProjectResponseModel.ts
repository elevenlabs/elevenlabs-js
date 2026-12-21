import * as core from '../../core';

export interface DeleteProjectResponseModel {
  /** The status of the studio project deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteProjectResponseModel: core.serialization.Schema<
  any,
  DeleteProjectResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteProjectResponseModelResponse = deleteProjectResponseModel;
export const deleteProjectResponseModelRequest = deleteProjectResponseModel;
