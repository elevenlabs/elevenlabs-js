import * as core from '../../core';
import {
  CreateClientAppointmentParamsSmbToolType,
  createClientAppointmentParamsSmbToolType,
} from './CreateClientAppointmentParamsSmbToolType';

export interface CreateClientAppointmentParams {
  smbToolType?: CreateClientAppointmentParamsSmbToolType;
}
/**
 * zurg schema for the CreateClientAppointmentParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createClientAppointmentParams: core.serialization.Schema<
  any,
  CreateClientAppointmentParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => createClientAppointmentParamsSmbToolType).optional(),
  ),
});
export const createClientAppointmentParamsResponse = createClientAppointmentParams;
export const createClientAppointmentParamsRequest = createClientAppointmentParams;
