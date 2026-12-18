import * as core from '../../core';
import {
  UpdateOrderParamsSmbToolType,
  updateOrderParamsSmbToolType,
} from './UpdateOrderParamsSmbToolType';

export interface UpdateOrderParams {
  smbToolType?: UpdateOrderParamsSmbToolType;
}
/**
 * zurg schema for the UpdateOrderParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateOrderParams: core.serialization.Schema<any, UpdateOrderParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateOrderParamsSmbToolType).optional(),
    ),
  });
export const updateOrderParamsResponse = updateOrderParams;
export const updateOrderParamsRequest = updateOrderParams;
