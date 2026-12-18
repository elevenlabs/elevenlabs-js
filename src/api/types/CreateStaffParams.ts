import * as core from '../../core';
import {
  CreateStaffParamsSmbToolType,
  createStaffParamsSmbToolType,
} from './CreateStaffParamsSmbToolType';

/**
 * Create a new staff member in the system.
 */
export interface CreateStaffParams {
  smbToolType?: CreateStaffParamsSmbToolType;
  /** Whether to offer an operating_hours timezone, set from the workspace's enable_per_resource_timezones. While that is off every staff member uses the workspace timezone, so the key is not offered. */
  perResourceTimezones?: boolean;
}
/**
 * zurg schema for the CreateStaffParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createStaffParams: core.serialization.Schema<any, CreateStaffParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createStaffParamsSmbToolType).optional(),
    ),
    perResourceTimezones: core.serialization.property(
      'per_resource_timezones',
      core.serialization.boolean().optional(),
    ),
  });
export const createStaffParamsResponse = createStaffParams;
export const createStaffParamsRequest = createStaffParams;
