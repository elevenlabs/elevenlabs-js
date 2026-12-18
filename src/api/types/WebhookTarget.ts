import * as core from '../../core';
import { WebhookTargetAll as _WebhookTargetAll, webhookTargetAll } from './WebhookTargetAll';
import { WebhookTargetIds as _WebhookTargetIds, webhookTargetIds } from './WebhookTargetIds';

export type WebhookTarget = WebhookTarget.All | WebhookTarget.Ids;

export namespace WebhookTarget {
  export interface All extends _WebhookTargetAll {
    type: 'all';
  }
  export interface Ids extends _WebhookTargetIds {
    type: 'ids';
  }
}

export const webhookTarget: core.serialization.Schema<any, WebhookTarget> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    all: core.serialization.lazyObject(
      () => webhookTargetAll as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    ids: core.serialization.lazyObject(
      () => webhookTargetIds as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const webhookTargetResponse = webhookTarget;
export const webhookTargetRequest = webhookTarget;
