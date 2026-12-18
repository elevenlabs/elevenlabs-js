import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getClientAppointmentsParamsSmbToolType } from '../../api/types/GetClientAppointmentsParamsSmbToolType';

export const GetClientAppointmentsParamsSmbToolType: core.serialization.Schema<
  GetClientAppointmentsParamsSmbToolType.Raw,
  ElevenLabs.GetClientAppointmentsParamsSmbToolType
> = getClientAppointmentsParamsSmbToolType;

export declare namespace GetClientAppointmentsParamsSmbToolType {
  export type Raw = 'get_client_appointments';
}
