import * as core from '../../core';

export interface WorkspaceCreateWebhookResponseModel {
  webhookId: string;
  webhookSecret?: string;
}
/**
 * zurg schema for the WorkspaceCreateWebhookResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceCreateWebhookResponseModel: core.serialization.Schema<
  any,
  WorkspaceCreateWebhookResponseModel
> = core.serialization.object({
  webhookId: core.serialization.property('webhook_id', core.serialization.string()),
  webhookSecret: core.serialization.property(
    'webhook_secret',
    core.serialization.string().optional(),
  ),
});
export const workspaceCreateWebhookResponseModelResponse = workspaceCreateWebhookResponseModel;
export const workspaceCreateWebhookResponseModelRequest = workspaceCreateWebhookResponseModel;
