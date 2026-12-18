import * as core from '../../core';
import {
  UpdateAgentConfigParamsSmbToolType,
  updateAgentConfigParamsSmbToolType,
} from './UpdateAgentConfigParamsSmbToolType';

export interface UpdateAgentConfigParams {
  smbToolType?: UpdateAgentConfigParamsSmbToolType;
}
/**
 * zurg schema for the UpdateAgentConfigParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAgentConfigParams: core.serialization.Schema<any, UpdateAgentConfigParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateAgentConfigParamsSmbToolType).optional(),
    ),
  });
export const updateAgentConfigParamsResponse = updateAgentConfigParams;
export const updateAgentConfigParamsRequest = updateAgentConfigParams;
