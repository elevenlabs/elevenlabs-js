import * as core from '../../core';
import {
  WebhookHmacSettingsAuthType,
  webhookHmacSettingsAuthType,
} from './WebhookHmacSettingsAuthType';

/**
 * Settings for creating an HMAC-authenticated webhook
 */
export interface WebhookHmacSettings {
  /** The authentication type for this webhook */
  authType: WebhookHmacSettingsAuthType;
  /** The display name for this webhook */
  name: string;
  /** The HTTPS callback URL that will be called when this webhook is triggered */
  webhookUrl: string;
  /** Optional custom request headers to include with each webhook delivery */
  requestHeaders?: Record<string, string>;
  /** Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards. */
  logRedactedFields?: string[];
}
/**
 * zurg schema for the WebhookHmacSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const webhookHmacSettings: core.serialization.Schema<any, WebhookHmacSettings> =
  core.serialization.object({
    authType: core.serialization.property(
      'auth_type',
      core.serialization.lazy(() => webhookHmacSettingsAuthType),
    ),
    name: core.serialization.string(),
    webhookUrl: core.serialization.property('webhook_url', core.serialization.string()),
    requestHeaders: core.serialization.property(
      'request_headers',
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
    logRedactedFields: core.serialization.property(
      'log_redacted_fields',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const webhookHmacSettingsResponse = webhookHmacSettings;
export const webhookHmacSettingsRequest = webhookHmacSettings;
