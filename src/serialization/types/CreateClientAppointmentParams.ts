import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createClientAppointmentParamsRequest,
  createClientAppointmentParamsResponse,
} from '../../api/types/CreateClientAppointmentParams';
import type { CreateClientAppointmentParamsSmbToolType } from './CreateClientAppointmentParamsSmbToolType';

export const CreateClientAppointmentParams: core.serialization.Schema<
  CreateClientAppointmentParams.Raw,
  ElevenLabs.CreateClientAppointmentParams
> = createClientAppointmentParamsResponse;

export declare namespace CreateClientAppointmentParams {
  export interface Raw {
    smb_tool_type?: CreateClientAppointmentParamsSmbToolType.Raw | null;
  }
}
