import * as core from '../../core';
import {
  GetClientByPhoneParamsSmbToolType,
  getClientByPhoneParamsSmbToolType,
} from './GetClientByPhoneParamsSmbToolType';

/**
 * Look up a client by their exact phone number.
 */
export interface GetClientByPhoneParams {
  smbToolType?: GetClientByPhoneParamsSmbToolType;
}
/**
 * zurg schema for the GetClientByPhoneParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getClientByPhoneParams: core.serialization.Schema<any, GetClientByPhoneParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => getClientByPhoneParamsSmbToolType).optional(),
    ),
  });
export const getClientByPhoneParamsResponse = getClientByPhoneParams;
export const getClientByPhoneParamsRequest = getClientByPhoneParams;
