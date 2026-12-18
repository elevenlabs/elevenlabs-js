import * as core from '../../core';
import { WebhookTargetAllType, webhookTargetAllType } from './WebhookTargetAllType';

/**
 * Deliver the result to all of the workspace's configured flows webhooks.
 */
export interface WebhookTargetAll {
  /** Send the result to all of the workspace's configured flows webhooks. */
  type: 'all';
}
/**
 * zurg schema for the WebhookTargetAll model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const webhookTargetAll: core.serialization.Schema<any, WebhookTargetAll> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, WebhookTargetAll>;
export const webhookTargetAllResponse = webhookTargetAll;
export const webhookTargetAllRequest = webhookTargetAll;
