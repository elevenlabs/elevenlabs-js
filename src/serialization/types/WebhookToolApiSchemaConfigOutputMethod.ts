import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookToolApiSchemaConfigOutputMethod } from '../../api/types/WebhookToolApiSchemaConfigOutputMethod';

export const WebhookToolApiSchemaConfigOutputMethod: core.serialization.Schema<
  WebhookToolApiSchemaConfigOutputMethod.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigOutputMethod
> = webhookToolApiSchemaConfigOutputMethod;

export declare namespace WebhookToolApiSchemaConfigOutputMethod {
  export type Raw = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
}
