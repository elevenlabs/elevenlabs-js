import * as core from '../../core';

export interface ConversationHistoryTranscriptFileInputResponseModel {
  fileId: string;
  originalFilename: string;
  mimeType: string;
  fileUrl: string;
}
/**
 * zurg schema for the ConversationHistoryTranscriptFileInputResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptFileInputResponseModel: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptFileInputResponseModel
> = core.serialization.object({
  fileId: core.serialization.property('file_id', core.serialization.string()),
  originalFilename: core.serialization.property('original_filename', core.serialization.string()),
  mimeType: core.serialization.property('mime_type', core.serialization.string()),
  fileUrl: core.serialization.property('file_url', core.serialization.string()),
});
export const conversationHistoryTranscriptFileInputResponseModelResponse =
  conversationHistoryTranscriptFileInputResponseModel;
export const conversationHistoryTranscriptFileInputResponseModelRequest =
  conversationHistoryTranscriptFileInputResponseModel;
