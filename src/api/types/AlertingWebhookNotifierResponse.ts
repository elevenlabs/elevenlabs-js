import * as core from '../../core';

export interface AlertingWebhookNotifierResponse {
  webhookId: string;
}
/**
 * zurg schema for the AlertingWebhookNotifierResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingWebhookNotifierResponse_3: core.serialization.Schema<
  any,
  AlertingWebhookNotifierResponse
> = core.serialization.object({
  webhookId: core.serialization.property('webhook_id', core.serialization.string()),
});
export const alertingWebhookNotifierResponseResponse = alertingWebhookNotifierResponse_3;
export const alertingWebhookNotifierResponseRequest = alertingWebhookNotifierResponse_3;
