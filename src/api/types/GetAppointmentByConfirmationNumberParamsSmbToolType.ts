import * as core from '../../core';

export const GetAppointmentByConfirmationNumberParamsSmbToolType = {
  GetAppointmentByConfirmationNumber: 'get_appointment_by_confirmation_number',
} as const;

export type GetAppointmentByConfirmationNumberParamsSmbToolType =
  (typeof GetAppointmentByConfirmationNumberParamsSmbToolType)[keyof typeof GetAppointmentByConfirmationNumberParamsSmbToolType];

export const getAppointmentByConfirmationNumberParamsSmbToolType: core.serialization.Schema<
  any,
  GetAppointmentByConfirmationNumberParamsSmbToolType
> = core.serialization.stringLiteral('get_appointment_by_confirmation_number');
