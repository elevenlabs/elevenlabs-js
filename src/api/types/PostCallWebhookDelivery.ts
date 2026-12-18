import * as core from '../../core';
import {
  PostCallWebhookDeliveryStatus,
  postCallWebhookDeliveryStatus,
} from './PostCallWebhookDeliveryStatus';
import {
  PostCallWebhookDeliveryReason,
  postCallWebhookDeliveryReason,
} from './PostCallWebhookDeliveryReason';

export interface PostCallWebhookDelivery {
  status: PostCallWebhookDeliveryStatus;
  /** Why the webhook was skipped or its last attempt failed. */
  reason?: PostCallWebhookDeliveryReason;
  /** The status code the endpoint answered with. */
  httpStatusCode?: number;
  /** The webhook the event is sent to; unset when none is configured. */
  webhookId?: string;
  /** Number of the latest delivery attempt, including a retry skipped or failed before sending; 0 when the first attempt was skipped or failed before sending. */
  attempts: number;
  /** When this status was recorded. */
  updatedAtUnixSecs: number;
}
/**
 * zurg schema for the PostCallWebhookDelivery model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postCallWebhookDelivery: core.serialization.Schema<any, PostCallWebhookDelivery> =
  core.serialization.object({
    status: core.serialization.lazy(() => postCallWebhookDeliveryStatus),
    reason: core.serialization.lazy(() => postCallWebhookDeliveryReason).optional(),
    httpStatusCode: core.serialization.property(
      'http_status_code',
      core.serialization.number().optional(),
    ),
    webhookId: core.serialization.property('webhook_id', core.serialization.string().optional()),
    attempts: core.serialization.number(),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
  });
export const postCallWebhookDeliveryResponse = postCallWebhookDelivery;
export const postCallWebhookDeliveryRequest = postCallWebhookDelivery;
