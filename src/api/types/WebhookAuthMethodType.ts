import * as core from '../../core';

export const WebhookAuthMethodType = {
  Hmac: 'hmac',
  Oauth2: 'oauth2',
  Mtls: 'mtls',
} as const;

export type WebhookAuthMethodType =
  (typeof WebhookAuthMethodType)[keyof typeof WebhookAuthMethodType];

export const webhookAuthMethodType: core.serialization.Schema<any, WebhookAuthMethodType> =
  core.serialization.enum_(['hmac', 'oauth2', 'mtls']);
