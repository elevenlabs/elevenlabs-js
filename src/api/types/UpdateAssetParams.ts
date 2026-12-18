import * as core from '../../core';
import {
  UpdateAssetParamsSmbToolType,
  updateAssetParamsSmbToolType,
} from './UpdateAssetParamsSmbToolType';

export interface UpdateAssetParams {
  smbToolType?: UpdateAssetParamsSmbToolType;
  /** Whether to offer an operating_hours timezone, set from the workspace's enable_per_resource_timezones. */
  perResourceTimezones?: boolean;
}
/**
 * zurg schema for the UpdateAssetParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAssetParams: core.serialization.Schema<any, UpdateAssetParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateAssetParamsSmbToolType).optional(),
    ),
    perResourceTimezones: core.serialization.property(
      'per_resource_timezones',
      core.serialization.boolean().optional(),
    ),
  });
export const updateAssetParamsResponse = updateAssetParams;
export const updateAssetParamsRequest = updateAssetParams;
