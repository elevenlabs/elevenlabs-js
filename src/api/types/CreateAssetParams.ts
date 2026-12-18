import * as core from '../../core';
import {
  CreateAssetParamsSmbToolType,
  createAssetParamsSmbToolType,
} from './CreateAssetParamsSmbToolType';

export interface CreateAssetParams {
  smbToolType?: CreateAssetParamsSmbToolType;
  /** Whether to offer an operating_hours timezone, set from the workspace's enable_per_resource_timezones. */
  perResourceTimezones?: boolean;
}
/**
 * zurg schema for the CreateAssetParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAssetParams: core.serialization.Schema<any, CreateAssetParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createAssetParamsSmbToolType).optional(),
    ),
    perResourceTimezones: core.serialization.property(
      'per_resource_timezones',
      core.serialization.boolean().optional(),
    ),
  });
export const createAssetParamsResponse = createAssetParams;
export const createAssetParamsRequest = createAssetParams;
