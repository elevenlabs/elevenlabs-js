import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getClientAppointmentsParamsRequest,
  getClientAppointmentsParamsResponse,
} from '../../api/types/GetClientAppointmentsParams';
import type { GetClientAppointmentsParamsSmbToolType } from './GetClientAppointmentsParamsSmbToolType';

export const GetClientAppointmentsParams: core.serialization.Schema<
  GetClientAppointmentsParams.Raw,
  ElevenLabs.GetClientAppointmentsParams
> = getClientAppointmentsParamsResponse;

export declare namespace GetClientAppointmentsParams {
  export interface Raw {
    include_cancelled?: boolean | null;
    smb_tool_type?: GetClientAppointmentsParamsSmbToolType.Raw | null;
  }
}
