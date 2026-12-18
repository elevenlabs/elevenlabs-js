import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookTranscriptFormat } from '../../api/types/WebhookTranscriptFormat';

export const WebhookTranscriptFormat: core.serialization.Schema<
  WebhookTranscriptFormat.Raw,
  ElevenLabs.WebhookTranscriptFormat
> = webhookTranscriptFormat;

export declare namespace WebhookTranscriptFormat {
  export type Raw = 'json' | 'opentelemetry';
}
