import * as core from '../../core';
import {
  UpdateStaffParamsSmbToolType,
  updateStaffParamsSmbToolType,
} from './UpdateStaffParamsSmbToolType';

/**
 * Update an existing staff member's information.
 */
export interface UpdateStaffParams {
  smbToolType?: UpdateStaffParamsSmbToolType;
  /** Whether to offer an operating_hours timezone, set from the workspace's enable_per_resource_timezones. While that is off every staff member uses the workspace timezone, so the key is not offered. */
  perResourceTimezones?: boolean;
}
/**
 * zurg schema for the UpdateStaffParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStaffParams: core.serialization.Schema<any, UpdateStaffParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateStaffParamsSmbToolType).optional(),
    ),
    perResourceTimezones: core.serialization.property(
      'per_resource_timezones',
      core.serialization.boolean().optional(),
    ),
  });
export const updateStaffParamsResponse = updateStaffParams;
export const updateStaffParamsRequest = updateStaffParams;
