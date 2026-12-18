import * as core from '../../core';
import {
  DeleteAgentRuleParamsSmbToolType,
  deleteAgentRuleParamsSmbToolType,
} from './DeleteAgentRuleParamsSmbToolType';

export interface DeleteAgentRuleParams {
  smbToolType?: DeleteAgentRuleParamsSmbToolType;
}
/**
 * zurg schema for the DeleteAgentRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteAgentRuleParams: core.serialization.Schema<any, DeleteAgentRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteAgentRuleParamsSmbToolType).optional(),
    ),
  });
export const deleteAgentRuleParamsResponse = deleteAgentRuleParams;
export const deleteAgentRuleParamsRequest = deleteAgentRuleParams;
