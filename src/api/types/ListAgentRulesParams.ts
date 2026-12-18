import * as core from '../../core';
import {
  ListAgentRulesParamsSmbToolType,
  listAgentRulesParamsSmbToolType,
} from './ListAgentRulesParamsSmbToolType';

export interface ListAgentRulesParams {
  smbToolType?: ListAgentRulesParamsSmbToolType;
}
/**
 * zurg schema for the ListAgentRulesParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listAgentRulesParams: core.serialization.Schema<any, ListAgentRulesParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listAgentRulesParamsSmbToolType).optional(),
    ),
  });
export const listAgentRulesParamsResponse = listAgentRulesParams;
export const listAgentRulesParamsRequest = listAgentRulesParams;
