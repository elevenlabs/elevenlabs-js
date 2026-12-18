import * as core from '../../core';
import {
  CreateAgentProcedureParamsSmbToolType,
  createAgentProcedureParamsSmbToolType,
} from './CreateAgentProcedureParamsSmbToolType';

export interface CreateAgentProcedureParams {
  smbToolType?: CreateAgentProcedureParamsSmbToolType;
}
/**
 * zurg schema for the CreateAgentProcedureParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentProcedureParams: core.serialization.Schema<
  any,
  CreateAgentProcedureParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => createAgentProcedureParamsSmbToolType).optional(),
  ),
});
export const createAgentProcedureParamsResponse = createAgentProcedureParams;
export const createAgentProcedureParamsRequest = createAgentProcedureParams;
