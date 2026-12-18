import * as core from '../../core';

export const WebhookToolApiSchemaConfigOutputMethod = {
  Get: 'GET',
  Post: 'POST',
  Put: 'PUT',
  Patch: 'PATCH',
  Delete: 'DELETE',
} as const;

export type WebhookToolApiSchemaConfigOutputMethod =
  (typeof WebhookToolApiSchemaConfigOutputMethod)[keyof typeof WebhookToolApiSchemaConfigOutputMethod];

export const webhookToolApiSchemaConfigOutputMethod: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigOutputMethod
> = core.serialization.enum_(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
