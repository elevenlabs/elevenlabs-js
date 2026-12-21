import * as core from '../../core';

export const PostCallWebhookDeliveryReason = {
  NotConfigured: 'not_configured',
  WebhookDisabled: 'webhook_disabled',
  WebhookAutoDisabled: 'webhook_auto_disabled',
  WebhookNotFound: 'webhook_not_found',
  ConfigurationError: 'configuration_error',
  RedactionFailed: 'redaction_failed',
  PersistentSession: 'persistent_session',
  NoAudio: 'no_audio',
  InternalError: 'internal_error',
  Timeout: 'timeout',
  ConnectionError: 'connection_error',
  HttpError: 'http_error',
  RetryQueueFull: 'retry_queue_full',
} as const;

export type PostCallWebhookDeliveryReason =
  (typeof PostCallWebhookDeliveryReason)[keyof typeof PostCallWebhookDeliveryReason];

export const postCallWebhookDeliveryReason: core.serialization.Schema<
  any,
  PostCallWebhookDeliveryReason
> = core.serialization.enum_([
  'not_configured',
  'webhook_disabled',
  'webhook_auto_disabled',
  'webhook_not_found',
  'configuration_error',
  'redaction_failed',
  'persistent_session',
  'no_audio',
  'internal_error',
  'timeout',
  'connection_error',
  'http_error',
  'retry_queue_full',
]);
