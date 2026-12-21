import * as core from '../../core';
import {
  GetClientOrdersParamsSmbToolType,
  getClientOrdersParamsSmbToolType,
} from './GetClientOrdersParamsSmbToolType';

export interface GetClientOrdersParams {
  smbToolType?: GetClientOrdersParamsSmbToolType;
  includeCancelled?: boolean;
}
/**
 * zurg schema for the GetClientOrdersParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getClientOrdersParams: core.serialization.Schema<any, GetClientOrdersParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => getClientOrdersParamsSmbToolType).optional(),
    ),
    includeCancelled: core.serialization.property(
      'include_cancelled',
      core.serialization.boolean().optional(),
    ),
  });
export const getClientOrdersParamsResponse = getClientOrdersParams;
export const getClientOrdersParamsRequest = getClientOrdersParams;
