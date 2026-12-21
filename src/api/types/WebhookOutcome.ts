import * as core from '../../core';

export const WebhookOutcome = {
  Delivered: 'delivered',
  FailedRetryScheduled: 'failed_retry_scheduled',
  FailedExhausted: 'failed_exhausted',
  FailedNoRetry: 'failed_no_retry',
  FailedRetryError: 'failed_retry_error',
  DroppedQueueFull: 'dropped_queue_full',
  DroppedPayloadTooLarge: 'dropped_payload_too_large',
  SkippedDisabled: 'skipped_disabled',
  NotSentConfiguration: 'not_sent_configuration',
} as const;

export type WebhookOutcome = (typeof WebhookOutcome)[keyof typeof WebhookOutcome];

export const webhookOutcome: core.serialization.Schema<any, WebhookOutcome> =
  core.serialization.enum_([
    'delivered',
    'failed_retry_scheduled',
    'failed_exhausted',
    'failed_no_retry',
    'failed_retry_error',
    'dropped_queue_full',
    'dropped_payload_too_large',
    'skipped_disabled',
    'not_sent_configuration',
  ]);
