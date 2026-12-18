import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookHmacSettingsAuthType } from '../../api/types/WebhookHmacSettingsAuthType';

export const WebhookHmacSettingsAuthType: core.serialization.Schema<
  WebhookHmacSettingsAuthType.Raw,
  ElevenLabs.WebhookHmacSettingsAuthType
> = webhookHmacSettingsAuthType;

export declare namespace WebhookHmacSettingsAuthType {
  export type Raw = 'hmac';
}
