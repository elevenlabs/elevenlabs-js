import * as core from '../../core';
import {
  CreateOrderParamsSmbToolType,
  createOrderParamsSmbToolType,
} from './CreateOrderParamsSmbToolType';

export interface CreateOrderParams {
  smbToolType?: CreateOrderParamsSmbToolType;
}
/**
 * zurg schema for the CreateOrderParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createOrderParams: core.serialization.Schema<any, CreateOrderParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createOrderParamsSmbToolType).optional(),
    ),
  });
export const createOrderParamsResponse = createOrderParams;
export const createOrderParamsRequest = createOrderParams;
