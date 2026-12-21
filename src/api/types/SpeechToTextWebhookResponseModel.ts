import * as core from '../../core';

export interface SpeechToTextWebhookResponseModel {
  /** The message of the webhook response. */
  message: string;
  /** The request ID of the webhook response. */
  requestId: string;
  /** The transcription ID of the webhook response. */
  transcriptionId?: string;
}
/**
 * zurg schema for the SpeechToTextWebhookResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechToTextWebhookResponseModel: core.serialization.Schema<
  any,
  SpeechToTextWebhookResponseModel
> = core.serialization.object({
  message: core.serialization.string(),
  requestId: core.serialization.property('request_id', core.serialization.string()),
  transcriptionId: core.serialization.property(
    'transcription_id',
    core.serialization.string().optional(),
  ),
});
export const speechToTextWebhookResponseModelResponse = speechToTextWebhookResponseModel;
export const speechToTextWebhookResponseModelRequest = speechToTextWebhookResponseModel;
