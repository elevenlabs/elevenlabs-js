import * as core from '../../core';

export const WebhookToolApiSchemaConfigInputContentType = {
  ApplicationJson: 'application/json',
  ApplicationXWwwFormUrlencoded: 'application/x-www-form-urlencoded',
} as const;

export type WebhookToolApiSchemaConfigInputContentType =
  (typeof WebhookToolApiSchemaConfigInputContentType)[keyof typeof WebhookToolApiSchemaConfigInputContentType];

export const webhookToolApiSchemaConfigInputContentType: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigInputContentType
> = core.serialization.enum_(['application/json', 'application/x-www-form-urlencoded']);
