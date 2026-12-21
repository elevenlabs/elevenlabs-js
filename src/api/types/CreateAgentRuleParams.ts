import * as core from '../../core';
import {
  CreateAgentRuleParamsSmbToolType,
  createAgentRuleParamsSmbToolType,
} from './CreateAgentRuleParamsSmbToolType';

export interface CreateAgentRuleParams {
  smbToolType?: CreateAgentRuleParamsSmbToolType;
}
/**
 * zurg schema for the CreateAgentRuleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentRuleParams: core.serialization.Schema<any, CreateAgentRuleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createAgentRuleParamsSmbToolType).optional(),
    ),
  });
export const createAgentRuleParamsResponse = createAgentRuleParams;
export const createAgentRuleParamsRequest = createAgentRuleParams;
