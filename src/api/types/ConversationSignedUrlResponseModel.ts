import * as core from '../../core';

export interface ConversationSignedUrlResponseModel {
  signedUrl: string;
}
/**
 * zurg schema for the ConversationSignedUrlResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationSignedUrlResponseModel: core.serialization.Schema<
  any,
  ConversationSignedUrlResponseModel
> = core.serialization.object({
  signedUrl: core.serialization.property('signed_url', core.serialization.string()),
});
export const conversationSignedUrlResponseModelResponse = conversationSignedUrlResponseModel;
export const conversationSignedUrlResponseModelRequest = conversationSignedUrlResponseModel;
