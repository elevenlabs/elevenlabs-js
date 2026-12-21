import * as core from '../../core';

export const PostCallWebhookDeliveryStatus = {
  Delivered: 'delivered',
  Retrying: 'retrying',
  Failed: 'failed',
  Skipped: 'skipped',
} as const;

export type PostCallWebhookDeliveryStatus =
  (typeof PostCallWebhookDeliveryStatus)[keyof typeof PostCallWebhookDeliveryStatus];

export const postCallWebhookDeliveryStatus: core.serialization.Schema<
  any,
  PostCallWebhookDeliveryStatus
> = core.serialization.enum_(['delivered', 'retrying', 'failed', 'skipped']);
