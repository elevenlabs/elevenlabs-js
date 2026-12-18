import * as core from '../../core';
import {
  DeleteLocationParamsSmbToolType,
  deleteLocationParamsSmbToolType,
} from './DeleteLocationParamsSmbToolType';

export interface DeleteLocationParams {
  smbToolType?: DeleteLocationParamsSmbToolType;
}
/**
 * zurg schema for the DeleteLocationParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteLocationParams: core.serialization.Schema<any, DeleteLocationParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteLocationParamsSmbToolType).optional(),
    ),
  });
export const deleteLocationParamsResponse = deleteLocationParams;
export const deleteLocationParamsRequest = deleteLocationParams;
