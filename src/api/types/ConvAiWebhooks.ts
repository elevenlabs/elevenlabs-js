import * as core from '../../core';
import { WebhookEventType, webhookEventType } from './WebhookEventType';
import { WebhookTranscriptFormat, webhookTranscriptFormat } from './WebhookTranscriptFormat';

export interface ConvAiWebhooks {
  postCallWebhookId?: string;
  /** List of event types to send via webhook. Options: transcript, audio, call_initiation_failure, answering_machine_detection, unredacted_transcript, unredacted_audio. */
  events?: WebhookEventType[];
  transcriptFormat?: WebhookTranscriptFormat;
  /** When the transcript format is OpenTelemetry, send the webhook envelope around the OTLP export. Set false to POST the export itself. Stored as true for every other transcript format. */
  includeEnvelope?: boolean;
  /** When true, JSON post-call transcription webhooks omit the turn-by-turn transcript. Analysis, metadata, and other conversation fields are still sent. Ignored for OpenTelemetry transcript format. */
  excludeTranscript?: boolean;
  /** When true, JSON post-call transcription and analysis webhooks send a smaller payload with the same structure. It leaves out:
- null, `{}` and `[]` fields, and `false` booleans in transcript turns (a missing boolean means `false`);
- fields that repeat another one, such as the `analysis` `*_list` copies (the keyed results and `scoped` stay), `detailed_model_usage`, `system__conversation_history`, the `system__time` variables, and a tool result's parsed `result`;
- `metadata.features_usage` and each data collection item's `json_schema.description`.

Combines with `exclude_transcript`. Ignored for the OpenTelemetry format. */
  litePayload?: boolean;
  /** When true, post-call audio webhooks carry a download link to the stored recording (`audio_url`, valid for 24 hours) instead of the base64 MP3 (`full_audio`). Cannot be enabled in zero retention mode or with conversation encryption. The MP3 is still sent when the recording is not stored, and for unredacted audio. */
  audioAsUrl?: boolean;
  /** DEPRECATED: Use 'events' field instead. Whether to send audio data with post-call webhooks for ConvAI conversations */
  sendAudio?: boolean;
}
/**
 * zurg schema for the ConvAiWebhooks model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiWebhooks: core.serialization.Schema<any, ConvAiWebhooks> =
  core.serialization.object({
    postCallWebhookId: core.serialization.property(
      'post_call_webhook_id',
      core.serialization.string().optional(),
    ),
    events: core.serialization.list(core.serialization.lazy(() => webhookEventType)).optional(),
    transcriptFormat: core.serialization.property(
      'transcript_format',
      core.serialization.lazy(() => webhookTranscriptFormat).optional(),
    ),
    includeEnvelope: core.serialization.property(
      'include_envelope',
      core.serialization.boolean().optional(),
    ),
    excludeTranscript: core.serialization.property(
      'exclude_transcript',
      core.serialization.boolean().optional(),
    ),
    litePayload: core.serialization.property(
      'lite_payload',
      core.serialization.boolean().optional(),
    ),
    audioAsUrl: core.serialization.property(
      'audio_as_url',
      core.serialization.boolean().optional(),
    ),
    sendAudio: core.serialization.property('send_audio', core.serialization.boolean().optional()),
  });
export const convAiWebhooksResponse = convAiWebhooks;
export const convAiWebhooksRequest = convAiWebhooks;
