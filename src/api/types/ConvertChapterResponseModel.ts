import * as core from '../../core';

export interface ConvertChapterResponseModel {
  /** The status of the studio chapter conversion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the ConvertChapterResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convertChapterResponseModel: core.serialization.Schema<
  any,
  ConvertChapterResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const convertChapterResponseModelResponse = convertChapterResponseModel;
export const convertChapterResponseModelRequest = convertChapterResponseModel;
