import * as core from '../../core';
import {
  UpdateProductParamsSmbToolType,
  updateProductParamsSmbToolType,
} from './UpdateProductParamsSmbToolType';

export interface UpdateProductParams {
  smbToolType?: UpdateProductParamsSmbToolType;
}
/**
 * zurg schema for the UpdateProductParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateProductParams: core.serialization.Schema<any, UpdateProductParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateProductParamsSmbToolType).optional(),
    ),
  });
export const updateProductParamsResponse = updateProductParams;
export const updateProductParamsRequest = updateProductParams;
