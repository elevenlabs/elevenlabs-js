import * as core from '../../core';
import {
  DeleteAgentProcedureParamsSmbToolType,
  deleteAgentProcedureParamsSmbToolType,
} from './DeleteAgentProcedureParamsSmbToolType';

export interface DeleteAgentProcedureParams {
  smbToolType?: DeleteAgentProcedureParamsSmbToolType;
}
/**
 * zurg schema for the DeleteAgentProcedureParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteAgentProcedureParams: core.serialization.Schema<
  any,
  DeleteAgentProcedureParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => deleteAgentProcedureParamsSmbToolType).optional(),
  ),
});
export const deleteAgentProcedureParamsResponse = deleteAgentProcedureParams;
export const deleteAgentProcedureParamsRequest = deleteAgentProcedureParams;
