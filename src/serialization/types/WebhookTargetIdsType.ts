import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookTargetIdsType } from '../../api/types/WebhookTargetIdsType';

export const WebhookTargetIdsType: core.serialization.Schema<
  WebhookTargetIdsType.Raw,
  ElevenLabs.WebhookTargetIdsType
> = webhookTargetIdsType;

export declare namespace WebhookTargetIdsType {
  export type Raw = 'ids';
}
