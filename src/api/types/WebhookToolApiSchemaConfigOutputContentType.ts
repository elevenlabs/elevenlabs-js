import * as core from '../../core';

export const WebhookToolApiSchemaConfigOutputContentType = {
  ApplicationJson: 'application/json',
  ApplicationXWwwFormUrlencoded: 'application/x-www-form-urlencoded',
} as const;

export type WebhookToolApiSchemaConfigOutputContentType =
  (typeof WebhookToolApiSchemaConfigOutputContentType)[keyof typeof WebhookToolApiSchemaConfigOutputContentType];

export const webhookToolApiSchemaConfigOutputContentType: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigOutputContentType
> = core.serialization.enum_(['application/json', 'application/x-www-form-urlencoded']);
