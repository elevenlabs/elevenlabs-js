import * as core from '../../../../../../../../core';

export interface BodyUploadFileV1ConvaiConversationsConversationIdFilesPost {
  /** Image, PDF, or text file to upload */
  file: core.file.Uploadable;
}
/**
 * zurg schema for the BodyUploadFileV1ConvaiConversationsConversationIdFilesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUploadFileV1ConvaiConversationsConversationIdFilesPost: core.serialization.Schema<
  any,
  BodyUploadFileV1ConvaiConversationsConversationIdFilesPost
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
});
export const bodyUploadFileV1ConvaiConversationsConversationIdFilesPostResponse =
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPost;
export const bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest =
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPost;
