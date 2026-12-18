import * as core from '../../core';
import { CampaignConfigOutput, campaignConfigOutput } from './CampaignConfigOutput';

export interface WorkspaceConfigResponse {
  /** Increases with every replacement; send it as `expected_version`. */
  version: number;
  config: CampaignConfigOutput;
}
/**
 * zurg schema for the WorkspaceConfigResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceConfigResponse: core.serialization.Schema<any, WorkspaceConfigResponse> =
  core.serialization.object({
    version: core.serialization.number(),
    config: core.serialization.lazy(() => campaignConfigOutput),
  });
export const workspaceConfigResponseResponse = workspaceConfigResponse;
export const workspaceConfigResponseRequest = workspaceConfigResponse;
