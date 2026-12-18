import * as core from '../../core';
import {
  DeleteAssetParamsSmbToolType,
  deleteAssetParamsSmbToolType,
} from './DeleteAssetParamsSmbToolType';

export interface DeleteAssetParams {
  smbToolType?: DeleteAssetParamsSmbToolType;
}
/**
 * zurg schema for the DeleteAssetParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteAssetParams: core.serialization.Schema<any, DeleteAssetParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteAssetParamsSmbToolType).optional(),
    ),
  });
export const deleteAssetParamsResponse = deleteAssetParams;
export const deleteAssetParamsRequest = deleteAssetParams;
