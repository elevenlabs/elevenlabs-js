import * as core from '../../core';
import {
  DeleteProductParamsSmbToolType,
  deleteProductParamsSmbToolType,
} from './DeleteProductParamsSmbToolType';

export interface DeleteProductParams {
  smbToolType?: DeleteProductParamsSmbToolType;
}
/**
 * zurg schema for the DeleteProductParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteProductParams: core.serialization.Schema<any, DeleteProductParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteProductParamsSmbToolType).optional(),
    ),
  });
export const deleteProductParamsResponse = deleteProductParams;
export const deleteProductParamsRequest = deleteProductParams;
