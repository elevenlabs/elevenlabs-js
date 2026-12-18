import * as core from '../../core';

export const WebhookTranscriptFormat = {
  Json: 'json',
  Opentelemetry: 'opentelemetry',
} as const;

export type WebhookTranscriptFormat =
  (typeof WebhookTranscriptFormat)[keyof typeof WebhookTranscriptFormat];

export const webhookTranscriptFormat: core.serialization.Schema<any, WebhookTranscriptFormat> =
  core.serialization.enum_(['json', 'opentelemetry']);
