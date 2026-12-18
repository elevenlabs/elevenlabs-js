import * as core from '../../core';

export interface AlertingWebhookNotifier {
  /** ID of the workspace webhook to deliver alert lifecycle notifications to. */
  webhookId: string;
}
/**
 * zurg schema for the AlertingWebhookNotifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingWebhookNotifier: core.serialization.Schema<any, AlertingWebhookNotifier> =
  core.serialization.object({
    webhookId: core.serialization.property('webhook_id', core.serialization.string()),
  });
export const alertingWebhookNotifierResponse = alertingWebhookNotifier;
export const alertingWebhookNotifierRequest = alertingWebhookNotifier;
