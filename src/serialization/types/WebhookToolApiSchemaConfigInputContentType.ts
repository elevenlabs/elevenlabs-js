import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookToolApiSchemaConfigInputContentType } from '../../api/types/WebhookToolApiSchemaConfigInputContentType';

export const WebhookToolApiSchemaConfigInputContentType: core.serialization.Schema<
  WebhookToolApiSchemaConfigInputContentType.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigInputContentType
> = webhookToolApiSchemaConfigInputContentType;

export declare namespace WebhookToolApiSchemaConfigInputContentType {
  export type Raw = 'application/json' | 'application/x-www-form-urlencoded';
}
