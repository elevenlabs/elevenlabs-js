import * as core from '../../core';
import {
  WorkspaceWebhookResponseModel,
  workspaceWebhookResponseModel,
} from './WorkspaceWebhookResponseModel';

export interface WorkspaceWebhookListResponseModel {
  /** List of webhooks currently configured for the workspace */
  webhooks: WorkspaceWebhookResponseModel[];
}
/**
 * zurg schema for the WorkspaceWebhookListResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceWebhookListResponseModel: core.serialization.Schema<
  any,
  WorkspaceWebhookListResponseModel
> = core.serialization.object({
  webhooks: core.serialization.list(core.serialization.lazy(() => workspaceWebhookResponseModel)),
});
export const workspaceWebhookListResponseModelResponse = workspaceWebhookListResponseModel;
export const workspaceWebhookListResponseModelRequest = workspaceWebhookListResponseModel;
