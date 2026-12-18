import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookTargetIdsRequest,
  webhookTargetIdsResponse,
} from '../../api/types/WebhookTargetIds';
import type { WebhookTargetIdsType } from './WebhookTargetIdsType';

export const WebhookTargetIds: core.serialization.Schema<
  WebhookTargetIds.Raw,
  ElevenLabs.WebhookTargetIds
> = webhookTargetIdsResponse as unknown as core.serialization.Schema<
  WebhookTargetIds.Raw,
  ElevenLabs.WebhookTargetIds
>;

export declare namespace WebhookTargetIds {
  export interface Raw {
    type: WebhookTargetIdsType.Raw;
    ids: string[];
  }
}
