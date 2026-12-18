import * as core from '../../core';
import {
  ListAgentProceduresParamsSmbToolType,
  listAgentProceduresParamsSmbToolType,
} from './ListAgentProceduresParamsSmbToolType';

export interface ListAgentProceduresParams {
  smbToolType?: ListAgentProceduresParamsSmbToolType;
}
/**
 * zurg schema for the ListAgentProceduresParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listAgentProceduresParams: core.serialization.Schema<any, ListAgentProceduresParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listAgentProceduresParamsSmbToolType).optional(),
    ),
  });
export const listAgentProceduresParamsResponse = listAgentProceduresParams;
export const listAgentProceduresParamsRequest = listAgentProceduresParams;
