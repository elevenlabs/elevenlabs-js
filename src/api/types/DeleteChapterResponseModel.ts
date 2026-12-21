import * as core from '../../core';

export interface DeleteChapterResponseModel {
  /** The status of the studio chapter deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteChapterResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteChapterResponseModel: core.serialization.Schema<
  any,
  DeleteChapterResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteChapterResponseModelResponse = deleteChapterResponseModel;
export const deleteChapterResponseModelRequest = deleteChapterResponseModel;
