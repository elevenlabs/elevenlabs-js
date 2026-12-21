import * as core from '../../core';

export interface ConvAiFileUploadResponseModel {
  fileId: string;
}
/**
 * zurg schema for the ConvAiFileUploadResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiFileUploadResponseModel: core.serialization.Schema<
  any,
  ConvAiFileUploadResponseModel
> = core.serialization.object({
  fileId: core.serialization.property('file_id', core.serialization.string()),
});
export const convAiFileUploadResponseModelResponse = convAiFileUploadResponseModel;
export const convAiFileUploadResponseModelRequest = convAiFileUploadResponseModel;
