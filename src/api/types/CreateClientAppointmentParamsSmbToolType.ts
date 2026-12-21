import * as core from '../../core';

export const CreateClientAppointmentParamsSmbToolType = {
  CreateClientAppointment: 'create_client_appointment',
} as const;

export type CreateClientAppointmentParamsSmbToolType =
  (typeof CreateClientAppointmentParamsSmbToolType)[keyof typeof CreateClientAppointmentParamsSmbToolType];

export const createClientAppointmentParamsSmbToolType: core.serialization.Schema<
  any,
  CreateClientAppointmentParamsSmbToolType
> = core.serialization.stringLiteral('create_client_appointment');
