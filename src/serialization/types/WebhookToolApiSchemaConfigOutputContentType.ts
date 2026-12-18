import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookToolApiSchemaConfigOutputContentType } from '../../api/types/WebhookToolApiSchemaConfigOutputContentType';

export const WebhookToolApiSchemaConfigOutputContentType: core.serialization.Schema<
  WebhookToolApiSchemaConfigOutputContentType.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigOutputContentType
> = webhookToolApiSchemaConfigOutputContentType;

export declare namespace WebhookToolApiSchemaConfigOutputContentType {
  export type Raw = 'application/json' | 'application/x-www-form-urlencoded';
}
