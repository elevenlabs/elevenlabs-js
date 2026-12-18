import * as core from '../../core';
import { WebhookOutcome, webhookOutcome } from './WebhookOutcome';

export interface WebhookSendResultResponseModel {
  /** The delivery ID, also sent in the ElevenLabs-Webhook-Delivery-Id header. */
  deliveryId: string;
  outcome: WebhookOutcome;
  /** The HTTP status your endpoint returned, if it answered. */
  responseCode?: number;
  /** How long your endpoint took to answer, in milliseconds. */
  latencyMs?: number;
  /** The Content-Type your endpoint answered with, if it answered. */
  responseContentType?: string;
  /** The size of your endpoint's response body in bytes, if it answered. The body itself is never stored or returned. */
  responseBodyBytes?: number;
  /** Where a failure came from: recipient, configuration, external_transport or timeout. */
  failureOrigin?: string;
}
/**
 * zurg schema for the WebhookSendResultResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const webhookSendResultResponseModel: core.serialization.Schema<
  any,
  WebhookSendResultResponseModel
> = core.serialization.object({
  deliveryId: core.serialization.property('delivery_id', core.serialization.string()),
  outcome: core.serialization.lazy(() => webhookOutcome),
  responseCode: core.serialization.property(
    'response_code',
    core.serialization.number().optional(),
  ),
  latencyMs: core.serialization.property('latency_ms', core.serialization.number().optional()),
  responseContentType: core.serialization.property(
    'response_content_type',
    core.serialization.string().optional(),
  ),
  responseBodyBytes: core.serialization.property(
    'response_body_bytes',
    core.serialization.number().optional(),
  ),
  failureOrigin: core.serialization.property(
    'failure_origin',
    core.serialization.string().optional(),
  ),
});
export const webhookSendResultResponseModelResponse = webhookSendResultResponseModel;
export const webhookSendResultResponseModelRequest = webhookSendResultResponseModel;
