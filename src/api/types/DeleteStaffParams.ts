import * as core from '../../core';
import {
  DeleteStaffParamsSmbToolType,
  deleteStaffParamsSmbToolType,
} from './DeleteStaffParamsSmbToolType';

/**
 * Delete an existing staff member from the system.
 */
export interface DeleteStaffParams {
  smbToolType?: DeleteStaffParamsSmbToolType;
}
/**
 * zurg schema for the DeleteStaffParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteStaffParams: core.serialization.Schema<any, DeleteStaffParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteStaffParamsSmbToolType).optional(),
    ),
  });
export const deleteStaffParamsResponse = deleteStaffParams;
export const deleteStaffParamsRequest = deleteStaffParams;
