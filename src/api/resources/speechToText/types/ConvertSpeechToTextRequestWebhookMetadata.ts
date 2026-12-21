import * as core from '../../../../core';

/**
 * Optional metadata to be included in the webhook response. This should be a JSON string representing an object with a maximum depth of 2 levels and maximum size of 16KB. Useful for tracking internal IDs, job references, or other contextual information.
 */
export type ConvertSpeechToTextRequestWebhookMetadata = string | Record<string, unknown>;

export const convertSpeechToTextRequestWebhookMetadata: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestWebhookMetadata
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.record(core.serialization.string(), core.serialization.unknown()),
]);
export const convertSpeechToTextRequestWebhookMetadataResponse =
  convertSpeechToTextRequestWebhookMetadata;
export const convertSpeechToTextRequestWebhookMetadataRequest =
  convertSpeechToTextRequestWebhookMetadata;
