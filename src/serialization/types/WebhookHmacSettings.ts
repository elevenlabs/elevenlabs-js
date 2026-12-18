import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookHmacSettingsRequest,
  webhookHmacSettingsResponse,
} from '../../api/types/WebhookHmacSettings';
import type { WebhookHmacSettingsAuthType } from './WebhookHmacSettingsAuthType';

export const WebhookHmacSettings: core.serialization.Schema<
  WebhookHmacSettings.Raw,
  ElevenLabs.WebhookHmacSettings
> = webhookHmacSettingsResponse;

export declare namespace WebhookHmacSettings {
  export interface Raw {
    auth_type: WebhookHmacSettingsAuthType.Raw;
    name: string;
    webhook_url: string;
    request_headers?: Record<string, string> | null;
    log_redacted_fields?: string[] | null;
  }
}
