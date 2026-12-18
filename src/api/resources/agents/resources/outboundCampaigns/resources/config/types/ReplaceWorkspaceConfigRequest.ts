import * as core from '../../../../../../../../core';
import {
  CampaignConfigInput,
  campaignConfigInput,
} from '../../../../../../../types/CampaignConfigInput';

export interface ReplaceWorkspaceConfigRequest {
  /** The `version` of the configuration being replaced. Omit it only to create the first configuration. */
  expectedVersion?: number;
  config: CampaignConfigInput;
}
/**
 * zurg schema for the ReplaceWorkspaceConfigRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const replaceWorkspaceConfigRequest: core.serialization.Schema<
  any,
  ReplaceWorkspaceConfigRequest
> = core.serialization.object({
  expectedVersion: core.serialization.property(
    'expected_version',
    core.serialization.number().optional(),
  ),
  config: core.serialization.lazy(() => campaignConfigInput),
});
export const replaceWorkspaceConfigRequestResponse = replaceWorkspaceConfigRequest;
export const replaceWorkspaceConfigRequestRequest = replaceWorkspaceConfigRequest;
