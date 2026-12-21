import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createClientAppointmentParamsSmbToolType } from '../../api/types/CreateClientAppointmentParamsSmbToolType';

export const CreateClientAppointmentParamsSmbToolType: core.serialization.Schema<
  CreateClientAppointmentParamsSmbToolType.Raw,
  ElevenLabs.CreateClientAppointmentParamsSmbToolType
> = createClientAppointmentParamsSmbToolType;

export declare namespace CreateClientAppointmentParamsSmbToolType {
  export type Raw = 'create_client_appointment';
}
