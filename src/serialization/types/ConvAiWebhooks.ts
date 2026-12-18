import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { convAiWebhooksRequest, convAiWebhooksResponse } from '../../api/types/ConvAiWebhooks';
import type { WebhookEventType } from './WebhookEventType';
import type { WebhookTranscriptFormat } from './WebhookTranscriptFormat';

export const ConvAiWebhooks: core.serialization.Schema<
  ConvAiWebhooks.Raw,
  ElevenLabs.ConvAiWebhooks
> = convAiWebhooksResponse;

export declare namespace ConvAiWebhooks {
  export interface Raw {
    post_call_webhook_id?: string | null;
    events?: WebhookEventType.Raw[] | null;
    transcript_format?: WebhookTranscriptFormat.Raw | null;
    include_envelope?: boolean | null;
    exclude_transcript?: boolean | null;
    lite_payload?: boolean | null;
    audio_as_url?: boolean | null;
    send_audio?: boolean | null;
  }
}
