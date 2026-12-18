import * as core from '../../core';

export const WebhookHmacSettingsAuthType = {
  Hmac: 'hmac',
} as const;

export type WebhookHmacSettingsAuthType =
  (typeof WebhookHmacSettingsAuthType)[keyof typeof WebhookHmacSettingsAuthType];

export const webhookHmacSettingsAuthType: core.serialization.Schema<
  any,
  WebhookHmacSettingsAuthType
> = core.serialization.stringLiteral('hmac');
