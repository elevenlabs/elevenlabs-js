import * as core from '../../core';
import {
  ListAgentReferencesParamsSmbToolType,
  listAgentReferencesParamsSmbToolType,
} from './ListAgentReferencesParamsSmbToolType';

export interface ListAgentReferencesParams {
  smbToolType?: ListAgentReferencesParamsSmbToolType;
}
/**
 * zurg schema for the ListAgentReferencesParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listAgentReferencesParams: core.serialization.Schema<any, ListAgentReferencesParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listAgentReferencesParamsSmbToolType).optional(),
    ),
  });
export const listAgentReferencesParamsResponse = listAgentReferencesParams;
export const listAgentReferencesParamsRequest = listAgentReferencesParams;
