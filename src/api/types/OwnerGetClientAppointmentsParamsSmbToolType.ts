import * as core from '../../core';

export const OwnerGetClientAppointmentsParamsSmbToolType = {
  OwnerGetClientAppointments: 'owner_get_client_appointments',
} as const;

export type OwnerGetClientAppointmentsParamsSmbToolType =
  (typeof OwnerGetClientAppointmentsParamsSmbToolType)[keyof typeof OwnerGetClientAppointmentsParamsSmbToolType];

export const ownerGetClientAppointmentsParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerGetClientAppointmentsParamsSmbToolType
> = core.serialization.stringLiteral('owner_get_client_appointments');
