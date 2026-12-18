import * as core from '../../core';

export interface PatchWorkspaceWebhookResponseModel {
  /** The status of the workspace webhook patch request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the PatchWorkspaceWebhookResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchWorkspaceWebhookResponseModel: core.serialization.Schema<
  any,
  PatchWorkspaceWebhookResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const patchWorkspaceWebhookResponseModelResponse = patchWorkspaceWebhookResponseModel;
export const patchWorkspaceWebhookResponseModelRequest = patchWorkspaceWebhookResponseModel;
