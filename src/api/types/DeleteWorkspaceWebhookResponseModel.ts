import * as core from '../../core';

export interface DeleteWorkspaceWebhookResponseModel {
  /** The status of the workspace webhook deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteWorkspaceWebhookResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteWorkspaceWebhookResponseModel: core.serialization.Schema<
  any,
  DeleteWorkspaceWebhookResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteWorkspaceWebhookResponseModelResponse = deleteWorkspaceWebhookResponseModel;
export const deleteWorkspaceWebhookResponseModelRequest = deleteWorkspaceWebhookResponseModel;
