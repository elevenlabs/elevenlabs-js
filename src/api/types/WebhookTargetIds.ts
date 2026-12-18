import * as core from '../../core';
import { WebhookTargetIdsType, webhookTargetIdsType } from './WebhookTargetIdsType';

/**
 * Deliver the result to specific configured flows webhooks.
 */
export interface WebhookTargetIds {
  /** Send the result to the listed flows webhooks. */
  type: 'ids';
  /** The IDs of the workspace flows webhooks to deliver the result to. Each must be one of the workspace's configured flows webhooks. */
  ids: string[];
}
/**
 * zurg schema for the WebhookTargetIds model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const webhookTargetIds: core.serialization.Schema<any, WebhookTargetIds> =
  core.serialization.object({
    ids: core.serialization.list(core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, WebhookTargetIds>;
export const webhookTargetIdsResponse = webhookTargetIds;
export const webhookTargetIdsRequest = webhookTargetIds;
