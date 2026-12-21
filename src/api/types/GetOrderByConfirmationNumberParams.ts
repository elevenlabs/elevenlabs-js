import * as core from '../../core';
import {
  GetOrderByConfirmationNumberParamsSmbToolType,
  getOrderByConfirmationNumberParamsSmbToolType,
} from './GetOrderByConfirmationNumberParamsSmbToolType';

export interface GetOrderByConfirmationNumberParams {
  smbToolType?: GetOrderByConfirmationNumberParamsSmbToolType;
}
/**
 * zurg schema for the GetOrderByConfirmationNumberParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getOrderByConfirmationNumberParams: core.serialization.Schema<
  any,
  GetOrderByConfirmationNumberParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getOrderByConfirmationNumberParamsSmbToolType).optional(),
  ),
});
export const getOrderByConfirmationNumberParamsResponse = getOrderByConfirmationNumberParams;
export const getOrderByConfirmationNumberParamsRequest = getOrderByConfirmationNumberParams;
