import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAppointmentByConfirmationNumberParamsSmbToolType } from '../../api/types/GetAppointmentByConfirmationNumberParamsSmbToolType';

export const GetAppointmentByConfirmationNumberParamsSmbToolType: core.serialization.Schema<
  GetAppointmentByConfirmationNumberParamsSmbToolType.Raw,
  ElevenLabs.GetAppointmentByConfirmationNumberParamsSmbToolType
> = getAppointmentByConfirmationNumberParamsSmbToolType;

export declare namespace GetAppointmentByConfirmationNumberParamsSmbToolType {
  export type Raw = 'get_appointment_by_confirmation_number';
}
