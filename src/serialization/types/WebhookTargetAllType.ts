import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookTargetAllType } from '../../api/types/WebhookTargetAllType';

export const WebhookTargetAllType: core.serialization.Schema<
  WebhookTargetAllType.Raw,
  ElevenLabs.WebhookTargetAllType
> = webhookTargetAllType;

export declare namespace WebhookTargetAllType {
  export type Raw = 'all';
}
