import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookAuthMethodType } from '../../api/types/WebhookAuthMethodType';

export const WebhookAuthMethodType: core.serialization.Schema<
  WebhookAuthMethodType.Raw,
  ElevenLabs.WebhookAuthMethodType
> = webhookAuthMethodType;

export declare namespace WebhookAuthMethodType {
  export type Raw = 'hmac' | 'oauth2' | 'mtls';
}
