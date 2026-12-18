import * as core from '../../core';
import {
  UpdateAgentRuleParamsSmbToolType,
  updateAgentRuleParamsSmbToolType,
} from './UpdateAgentRuleParamsSmbToolType';

export interface UpdateAgentRuleParams {
  smbToolType?: UpdateAgentRuleParamsSmbToolType;
}
/**
 * zurg schema for the UpdateAgentRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAgentRuleParams: core.serialization.Schema<any, UpdateAgentRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateAgentRuleParamsSmbToolType).optional(),
    ),
  });
export const updateAgentRuleParamsResponse = updateAgentRuleParams;
export const updateAgentRuleParamsRequest = updateAgentRuleParams;
