import * as core from '../../core';

/**
 * A custom webhook header value, encrypted at rest.
 */
export interface AlertingWebhookSecretHeaderValue {
  encryptedValue: string;
  nonce: string;
}
/**
 * zurg schema for the AlertingWebhookSecretHeaderValue model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingWebhookSecretHeaderValue: core.serialization.Schema<
  any,
  AlertingWebhookSecretHeaderValue
> = core.serialization.object({
  encryptedValue: core.serialization.property('encrypted_value', core.serialization.string()),
  nonce: core.serialization.string(),
});
export const alertingWebhookSecretHeaderValueResponse = alertingWebhookSecretHeaderValue;
export const alertingWebhookSecretHeaderValueRequest = alertingWebhookSecretHeaderValue;
