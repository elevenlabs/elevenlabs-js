import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookTargetRequest, webhookTargetResponse } from '../../api/types/WebhookTarget';
import type { WebhookTargetAll as _WebhookTargetAll } from './WebhookTargetAll';
import type { WebhookTargetIds as _WebhookTargetIds } from './WebhookTargetIds';

export const WebhookTarget: core.serialization.Schema<WebhookTarget.Raw, ElevenLabs.WebhookTarget> =
  webhookTargetResponse;

export declare namespace WebhookTarget {
  export type Raw = WebhookTarget.All | WebhookTarget.Ids;

  export interface All extends _WebhookTargetAll.Raw {
    type: 'all';
  }
  export interface Ids extends _WebhookTargetIds.Raw {
    type: 'ids';
  }
}
