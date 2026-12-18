import * as core from '../../core';
import {
  DeleteServiceParamsSmbToolType,
  deleteServiceParamsSmbToolType,
} from './DeleteServiceParamsSmbToolType';

/**
 * Delete an existing service from the system.
 */
export interface DeleteServiceParams {
  smbToolType?: DeleteServiceParamsSmbToolType;
}
/**
 * zurg schema for the DeleteServiceParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteServiceParams: core.serialization.Schema<any, DeleteServiceParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteServiceParamsSmbToolType).optional(),
    ),
  });
export const deleteServiceParamsResponse = deleteServiceParams;
export const deleteServiceParamsRequest = deleteServiceParams;
