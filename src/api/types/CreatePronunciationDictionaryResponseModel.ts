import * as core from '../../core';

export interface CreatePronunciationDictionaryResponseModel {
  /** The status of the create pronunciation dictionary request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the CreatePronunciationDictionaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createPronunciationDictionaryResponseModel: core.serialization.Schema<
  any,
  CreatePronunciationDictionaryResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const createPronunciationDictionaryResponseModelResponse =
  createPronunciationDictionaryResponseModel;
export const createPronunciationDictionaryResponseModelRequest =
  createPronunciationDictionaryResponseModel;
