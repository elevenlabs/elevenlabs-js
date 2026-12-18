import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookToolApiSchemaConfigInputMethod } from '../../api/types/WebhookToolApiSchemaConfigInputMethod';

export const WebhookToolApiSchemaConfigInputMethod: core.serialization.Schema<
  WebhookToolApiSchemaConfigInputMethod.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigInputMethod
> = webhookToolApiSchemaConfigInputMethod;

export declare namespace WebhookToolApiSchemaConfigInputMethod {
  export type Raw = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
}
