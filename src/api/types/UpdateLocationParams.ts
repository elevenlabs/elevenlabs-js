import * as core from '../../core';
import {
  UpdateLocationParamsSmbToolType,
  updateLocationParamsSmbToolType,
} from './UpdateLocationParamsSmbToolType';

export interface UpdateLocationParams {
  smbToolType?: UpdateLocationParamsSmbToolType;
}
/**
 * zurg schema for the UpdateLocationParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateLocationParams: core.serialization.Schema<any, UpdateLocationParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateLocationParamsSmbToolType).optional(),
    ),
  });
export const updateLocationParamsResponse = updateLocationParams;
export const updateLocationParamsRequest = updateLocationParams;
