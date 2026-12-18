import * as core from '../../core';

export const WebhookToolApiSchemaConfigInputMethod = {
  Get: 'GET',
  Post: 'POST',
  Put: 'PUT',
  Patch: 'PATCH',
  Delete: 'DELETE',
} as const;

export type WebhookToolApiSchemaConfigInputMethod =
  (typeof WebhookToolApiSchemaConfigInputMethod)[keyof typeof WebhookToolApiSchemaConfigInputMethod];

export const webhookToolApiSchemaConfigInputMethod: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigInputMethod
> = core.serialization.enum_(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
