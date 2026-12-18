import * as core from '../../core';

export interface AdditionalFormatResponseModel {
  /** The requested format. */
  requestedFormat: string;
  /** The file extension of the additional format. */
  fileExtension: string;
  /** The content type of the additional format. */
  contentType: string;
  /** Whether the content is base64 encoded. */
  isBase64Encoded: boolean;
  /** The content of the additional format. */
  content: string;
}
/**
 * zurg schema for the AdditionalFormatResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const additionalFormatResponseModel: core.serialization.Schema<
  any,
  AdditionalFormatResponseModel
> = core.serialization.object({
  requestedFormat: core.serialization.property('requested_format', core.serialization.string()),
  fileExtension: core.serialization.property('file_extension', core.serialization.string()),
  contentType: core.serialization.property('content_type', core.serialization.string()),
  isBase64Encoded: core.serialization.property('is_base64_encoded', core.serialization.boolean()),
  content: core.serialization.string(),
});
export const additionalFormatResponseModelResponse = additionalFormatResponseModel;
export const additionalFormatResponseModelRequest = additionalFormatResponseModel;
