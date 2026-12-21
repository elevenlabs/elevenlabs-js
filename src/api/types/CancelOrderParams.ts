import * as core from '../../core';
import {
  CancelOrderParamsSmbToolType,
  cancelOrderParamsSmbToolType,
} from './CancelOrderParamsSmbToolType';

export interface CancelOrderParams {
  smbToolType?: CancelOrderParamsSmbToolType;
}
/**
 * zurg schema for the CancelOrderParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const cancelOrderParams: core.serialization.Schema<any, CancelOrderParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => cancelOrderParamsSmbToolType).optional(),
    ),
  });
export const cancelOrderParamsResponse = cancelOrderParams;
export const cancelOrderParamsRequest = cancelOrderParams;
