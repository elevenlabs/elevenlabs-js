import * as core from '../../core';
import {
  UpdateBusinessInfoParamsSmbToolType,
  updateBusinessInfoParamsSmbToolType,
} from './UpdateBusinessInfoParamsSmbToolType';

export interface UpdateBusinessInfoParams {
  smbToolType?: UpdateBusinessInfoParamsSmbToolType;
}
/**
 * zurg schema for the UpdateBusinessInfoParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateBusinessInfoParams: core.serialization.Schema<any, UpdateBusinessInfoParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateBusinessInfoParamsSmbToolType).optional(),
    ),
  });
export const updateBusinessInfoParamsResponse = updateBusinessInfoParams;
export const updateBusinessInfoParamsRequest = updateBusinessInfoParams;
