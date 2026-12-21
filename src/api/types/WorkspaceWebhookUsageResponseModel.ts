import * as core from '../../core';
import { WebhookUsageType, webhookUsageType } from './WebhookUsageType';

export interface WorkspaceWebhookUsageResponseModel {
  usageType: WebhookUsageType;
}
/**
 * zurg schema for the WorkspaceWebhookUsageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceWebhookUsageResponseModel: core.serialization.Schema<
  any,
  WorkspaceWebhookUsageResponseModel
> = core.serialization.object({
  usageType: core.serialization.property(
    'usage_type',
    core.serialization.lazy(() => webhookUsageType),
  ),
});
export const workspaceWebhookUsageResponseModelResponse = workspaceWebhookUsageResponseModel;
export const workspaceWebhookUsageResponseModelRequest = workspaceWebhookUsageResponseModel;
