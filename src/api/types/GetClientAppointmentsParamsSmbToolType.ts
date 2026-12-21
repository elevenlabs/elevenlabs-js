import * as core from '../../core';

export const GetClientAppointmentsParamsSmbToolType = {
  GetClientAppointments: 'get_client_appointments',
} as const;

export type GetClientAppointmentsParamsSmbToolType =
  (typeof GetClientAppointmentsParamsSmbToolType)[keyof typeof GetClientAppointmentsParamsSmbToolType];

export const getClientAppointmentsParamsSmbToolType: core.serialization.Schema<
  any,
  GetClientAppointmentsParamsSmbToolType
> = core.serialization.stringLiteral('get_client_appointments');
