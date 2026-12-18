import * as core from '../../core';
import {
  GetClientAppointmentsParamsSmbToolType,
  getClientAppointmentsParamsSmbToolType,
} from './GetClientAppointmentsParamsSmbToolType';

export interface GetClientAppointmentsParams {
  includeCancelled?: boolean;
  smbToolType?: GetClientAppointmentsParamsSmbToolType;
}
/**
 * zurg schema for the GetClientAppointmentsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getClientAppointmentsParams: core.serialization.Schema<
  any,
  GetClientAppointmentsParams
> = core.serialization.object({
  includeCancelled: core.serialization.property(
    'include_cancelled',
    core.serialization.boolean().optional(),
  ),
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getClientAppointmentsParamsSmbToolType).optional(),
  ),
});
export const getClientAppointmentsParamsResponse = getClientAppointmentsParams;
export const getClientAppointmentsParamsRequest = getClientAppointmentsParams;
