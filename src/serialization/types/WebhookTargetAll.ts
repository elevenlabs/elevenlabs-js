import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookTargetAllRequest,
  webhookTargetAllResponse,
} from '../../api/types/WebhookTargetAll';
import type { WebhookTargetAllType } from './WebhookTargetAllType';

export const WebhookTargetAll: core.serialization.Schema<
  WebhookTargetAll.Raw,
  ElevenLabs.WebhookTargetAll
> = webhookTargetAllResponse as unknown as core.serialization.Schema<
  WebhookTargetAll.Raw,
  ElevenLabs.WebhookTargetAll
>;

export declare namespace WebhookTargetAll {
  export interface Raw {
    type: WebhookTargetAllType.Raw;
  }
}
