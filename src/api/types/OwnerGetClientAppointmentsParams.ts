import * as core from '../../core';
import {
  OwnerGetClientAppointmentsParamsSmbToolType,
  ownerGetClientAppointmentsParamsSmbToolType,
} from './OwnerGetClientAppointmentsParamsSmbToolType';

/**
 * Appointments with the booking channel, internal notes and intake answers.
 */
export interface OwnerGetClientAppointmentsParams {
  includeCancelled?: boolean;
  smbToolType?: OwnerGetClientAppointmentsParamsSmbToolType;
}
/**
 * zurg schema for the OwnerGetClientAppointmentsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerGetClientAppointmentsParams: core.serialization.Schema<
  any,
  OwnerGetClientAppointmentsParams
> = core.serialization.object({
  includeCancelled: core.serialization.property(
    'include_cancelled',
    core.serialization.boolean().optional(),
  ),
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => ownerGetClientAppointmentsParamsSmbToolType).optional(),
  ),
});
export const ownerGetClientAppointmentsParamsResponse = ownerGetClientAppointmentsParams;
export const ownerGetClientAppointmentsParamsRequest = ownerGetClientAppointmentsParams;
