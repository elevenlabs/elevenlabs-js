import * as core from '../../core';
import {
  UpdateAgentProcedureParamsSmbToolType,
  updateAgentProcedureParamsSmbToolType,
} from './UpdateAgentProcedureParamsSmbToolType';

export interface UpdateAgentProcedureParams {
  smbToolType?: UpdateAgentProcedureParamsSmbToolType;
}
/**
 * zurg schema for the UpdateAgentProcedureParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAgentProcedureParams: core.serialization.Schema<
  any,
  UpdateAgentProcedureParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => updateAgentProcedureParamsSmbToolType).optional(),
  ),
});
export const updateAgentProcedureParamsResponse = updateAgentProcedureParams;
export const updateAgentProcedureParamsRequest = updateAgentProcedureParams;
