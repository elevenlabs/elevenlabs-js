import * as core from '../../core';

export interface ManualVerificationFileResponse {
  /** The ID of the file. */
  fileId: string;
  /** The name of the file. */
  fileName: string;
  /** The MIME type of the file. */
  mimeType: string;
  /** The size of the file in bytes. */
  sizeBytes: number;
  /** The date of the file in Unix time. */
  uploadDateUnix: number;
}
/**
 * zurg schema for the ManualVerificationFileResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const manualVerificationFileResponse: core.serialization.Schema<
  any,
  ManualVerificationFileResponse
> = core.serialization.object({
  fileId: core.serialization.property('file_id', core.serialization.string()),
  fileName: core.serialization.property('file_name', core.serialization.string()),
  mimeType: core.serialization.property('mime_type', core.serialization.string()),
  sizeBytes: core.serialization.property('size_bytes', core.serialization.number()),
  uploadDateUnix: core.serialization.property('upload_date_unix', core.serialization.number()),
});
export const manualVerificationFileResponseResponse = manualVerificationFileResponse;
export const manualVerificationFileResponseRequest = manualVerificationFileResponse;
